const mongoose = require("mongoose");

const Opportunity = require("../models/Opportunity");
const Student = require("../models/Student");

// Helper: Check valid MongoDB ID
const isValidId = (id) => {
    return mongoose.Types.ObjectId.isValid(id);
};

// Helper: Escape special regex characters
const escapeRegex = (value) => {
    return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Helper: Compare strings without case or extra-space issues
const normalizeString = (value) => {
    return String(value || "").trim().toLowerCase();
};

// Helper: Check duplicate opportunity
const findDuplicateOpportunity = async (data, excludeId = null) => {
    const filter = {
        title: {
            $regex: `^${escapeRegex(data.title.trim())}$`,
            $options: "i"
        },
        company: {
            $regex: `^${escapeRegex(data.company.trim())}$`,
            $options: "i"
        },
        applicationLink: data.applicationLink.trim(),
        applicationDeadline: new Date(data.applicationDeadline)
    };

    if (excludeId) {
        filter._id = { $ne: excludeId };
    }

    return await Opportunity.findOne(filter);
};


// ==========================================
// CREATE NEW OPPORTUNITY
// ==========================================

const createOpportunity = async (req, res) => {
    try {
        const {
            title,
            company,
            description,
            opportunityType,
            location,
            workMode,
            eligibleDegrees,
            eligibleBranches,
            eligibleYears,
            eligibleGraduationYears,
            minCGPA,
            requiredSkills,
            applicationDeadline,
            applicationLink
        } = req.body;

        // Check required fields
        if (
            !title?.trim() ||
            !company?.trim() ||
            !description?.trim() ||
            !opportunityType ||
            !workMode ||
            !applicationDeadline ||
            !applicationLink?.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        // Check valid deadline
        if (isNaN(new Date(applicationDeadline).getTime())) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid application deadline."
            });
        }

        // Check duplicate opportunity
        const duplicate = await findDuplicateOpportunity({
            title,
            company,
            applicationLink,
            applicationDeadline
        });

        if (duplicate) {
            return res.status(409).json({
                success: false,
                message: "This opportunity already exists."
            });
        }

        // Create opportunity
        const opportunity = await Opportunity.create({
            title: title.trim(),
            company: company.trim(),
            description: description.trim(),
            opportunityType,
            location,
            workMode,
            eligibleDegrees,
            eligibleBranches,
            eligibleYears,
            eligibleGraduationYears,
            minCGPA,
            requiredSkills,
            applicationDeadline,
            applicationLink: applicationLink.trim()
        });

        return res.status(201).json({
            success: true,
            message: "Opportunity created successfully!",
            data: opportunity
        });

    } catch (error) {
        console.error("Create Opportunity Error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to create opportunity. Please try again."
        });
    }
};


// ==========================================
// GET ALL ACTIVE OPPORTUNITIES
// ==========================================

const getAllOpportunities = async (req, res) => {
    try {
        const {
            search,
            opportunityType,
            workMode,
            location
        } = req.query;

        const filter = {
            isActive: true
        };

        // Search by title or company
        if (search?.trim()) {
            const safeSearch = escapeRegex(search.trim());

            filter.$or = [
                {
                    title: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                },
                {
                    company: {
                        $regex: safeSearch,
                        $options: "i"
                    }
                }
            ];
        }

        // Filter by opportunity type
        if (opportunityType) {
            filter.opportunityType = opportunityType;
        }

        // Filter by work mode
        if (workMode) {
            filter.workMode = workMode;
        }

        // Filter by location
        if (location?.trim()) {
            filter.location = {
                $regex: escapeRegex(location.trim()),
                $options: "i"
            };
        }

        const opportunities = await Opportunity.find(filter)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            message: "Opportunities fetched successfully!",
            count: opportunities.length,
            data: opportunities
        });

    } catch (error) {
        console.error("Get All Opportunities Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch opportunities. Please try again."
        });
    }
};


// ==========================================
// GET ELIGIBLE OPPORTUNITIES
// ==========================================

const getEligibleOpportunities = async (req, res) => {
    try {
        // Get logged-in student
        const student = await Student.findById(req.student._id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: "Student profile not found."
            });
        }

        // Fetch active opportunities
        const opportunities = await Opportunity.find({
            isActive: true
        }).sort({ createdAt: -1 });

        // Student skills in normalized format
        const studentSkills = (student.skills || []).map(skill =>
            normalizeString(skill)
        );

        // Filter eligible opportunities
        const eligibleOpportunities = opportunities.filter((opportunity) => {

            const eligibleDegrees = opportunity.eligibleDegrees || [];
            const eligibleBranches = opportunity.eligibleBranches || [];
            const eligibleYears = opportunity.eligibleYears || [];
            const eligibleGraduationYears =
                opportunity.eligibleGraduationYears || [];
            const requiredSkills = opportunity.requiredSkills || [];

            // Degree match
            const degreeMatch =
                eligibleDegrees.length === 0 ||
                eligibleDegrees.some(degree =>
                    normalizeString(degree) === normalizeString(student.degree)
                );

            // Branch match
            const branchMatch =
                eligibleBranches.length === 0 ||
                eligibleBranches.some(branch =>
                    normalizeString(branch) === normalizeString(student.branch)
                );

            // Current year match
            const yearMatch =
                eligibleYears.length === 0 ||
                eligibleYears.includes(Number(student.currentYear));

            // Graduation year match
            const graduationYearMatch =
                eligibleGraduationYears.length === 0 ||
                eligibleGraduationYears.includes(
                    Number(student.graduationYear)
                );

            // CGPA match
            const cgpaMatch =
                Number(opportunity.minCGPA || 0) === 0 ||
                (
                    student.cgpa !== undefined &&
                    student.cgpa !== null &&
                    Number(student.cgpa) >= Number(opportunity.minCGPA)
                );

            // Skills match
            const skillsMatch =
                requiredSkills.length === 0 ||
                requiredSkills.some(skill =>
                    studentSkills.includes(normalizeString(skill))
                );

            return (
                degreeMatch &&
                branchMatch &&
                yearMatch &&
                graduationYearMatch &&
                cgpaMatch &&
                skillsMatch
            );
        });

        return res.status(200).json({
            success: true,
            message: "Eligible opportunities fetched successfully!",
            count: eligibleOpportunities.length,
            data: eligibleOpportunities
        });

    } catch (error) {
        console.error("Get Eligible Opportunities Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch eligible opportunities."
        });
    }
};


// ==========================================
// GET SINGLE OPPORTUNITY
// ==========================================

const getSingleOpportunity = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID before database query
        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid opportunity ID."
            });
        }

        const opportunity = await Opportunity.findById(id);

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Opportunity fetched successfully!",
            data: opportunity
        });

    } catch (error) {
        console.error("Get Single Opportunity Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch opportunity. Please try again."
        });
    }
};


// ==========================================
// UPDATE OPPORTUNITY
// ==========================================

const updateOpportunity = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID
        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid opportunity ID."
            });
        }

        const updates = Object.keys(req.body);

        const allowedFields = [
            "title",
            "company",
            "description",
            "opportunityType",
            "location",
            "workMode",
            "eligibleDegrees",
            "eligibleBranches",
            "eligibleYears",
            "eligibleGraduationYears",
            "minCGPA",
            "requiredSkills",
            "applicationDeadline",
            "applicationLink",
            "isActive"
        ];

        // Check empty update
        if (updates.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please provide fields to update."
            });
        }

        // Check allowed fields
        const isValidOperation = updates.every(field =>
            allowedFields.includes(field)
        );

        if (!isValidOperation) {
            return res.status(400).json({
                success: false,
                message: "Invalid field. You cannot update this field."
            });
        }

        // Find opportunity
        const opportunity = await Opportunity.findById(id);

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found."
            });
        }

        // Check required string fields if provided
        const requiredStringFields = [
            "title",
            "company",
            "description",
            "applicationLink"
        ];

        for (const field of requiredStringFields) {
            if (
                updates.includes(field) &&
                (
                    typeof req.body[field] !== "string" ||
                    !req.body[field].trim()
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message: `${field} cannot be empty.`
                });
            }
        }

        // Check deadline if provided
        if (
            updates.includes("applicationDeadline") &&
            isNaN(new Date(req.body.applicationDeadline).getTime())
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid application deadline."
            });
        }

        // Prepare updated data for duplicate check
        const updatedData = {
            title: req.body.title ?? opportunity.title,
            company: req.body.company ?? opportunity.company,
            applicationLink:
                req.body.applicationLink ?? opportunity.applicationLink,
            applicationDeadline:
                req.body.applicationDeadline ?? opportunity.applicationDeadline
        };

        // Check duplicate
        const duplicate = await findDuplicateOpportunity(
            updatedData,
            id
        );

        if (duplicate) {
            return res.status(409).json({
                success: false,
                message: "Another opportunity with the same details already exists."
            });
        }

        // Apply updates
        updates.forEach(field => {
            opportunity[field] = req.body[field];
        });

        await opportunity.save();

        return res.status(200).json({
            success: true,
            message: "Opportunity updated successfully!",
            data: opportunity
        });

    } catch (error) {
        console.error("Update Opportunity Error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        return res.status(500).json({
            success: false,
            message: "Unable to update opportunity. Please try again."
        });
    }
};


// ==========================================
// DELETE OPPORTUNITY (SOFT DELETE)
// ==========================================

const deleteOpportunity = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID
        if (!isValidId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid opportunity ID."
            });
        }

        const opportunity = await Opportunity.findById(id);

        if (!opportunity) {
            return res.status(404).json({
                success: false,
                message: "Opportunity not found."
            });
        }

        if (!opportunity.isActive) {
            return res.status(400).json({
                success: false,
                message: "Opportunity is already inactive."
            });
        }

        // Soft delete
        opportunity.isActive = false;

        await opportunity.save();

        return res.status(200).json({
            success: true,
            message: "Opportunity deleted successfully."
        });

    } catch (error) {
        console.error("Delete Opportunity Error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to delete opportunity. Please try again."
        });
    }
};


// ==========================================
// EXPORT CONTROLLER
// ==========================================

module.exports = {
    createOpportunity,
    getAllOpportunities,
    getSingleOpportunity,
    updateOpportunity,
    deleteOpportunity,
    getEligibleOpportunities
};