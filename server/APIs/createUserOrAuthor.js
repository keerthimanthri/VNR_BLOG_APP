const UserAuthor = require("../Models/userAuthorModel");

async function createUserOrAuthor(req, res) {
    try {
        // Get user or author object from request body
        const newUserAuthor = req.body;

        console.log("Received data:", newUserAuthor); // Debugging step

        // Validate required fields before saving
        if (
            !newUserAuthor.role ||
            !newUserAuthor.firstName ||
            !newUserAuthor.email ||
            !newUserAuthor.profileImageUrl ||
            newUserAuthor.isActive === undefined
        ) {
            return res.status(400).json({ message: "Missing required fields" });
        }

        // Find user by email
        const userInDb = await UserAuthor.findOne({ email: newUserAuthor.email });

        if (userInDb !== null) {
            // Check if the role matches
            if (newUserAuthor.role === userInDb.role) {
                return res.status(200).send({ message: newUserAuthor.role, payload: userInDb });
            } else {
                return res.status(400).send({ message: "Invalid role" });
            }
        } else {
            // Assign default values if missing
            newUserAuthor.isActive = newUserAuthor.isActive ?? true;
            newUserAuthor.role = newUserAuthor.role ?? "user";

            let newUser = new UserAuthor(newUserAuthor);
            let newUserOrAuthorDoc = await newUser.save();
            return res.status(201).send({ message: newUserOrAuthorDoc.role, payload: newUserOrAuthorDoc });
        }
    } catch (error) {
        console.error("Error in createUserOrAuthor:", error);
        return res.status(500).send({ message: "Server error", error });
    }
}

module.exports = createUserOrAuthor;
