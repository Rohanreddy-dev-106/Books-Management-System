/** @format */

import usermodel from "../models/users.schema.js";

export default class UserRepo {
    async Signup(new_user) {
        try {
            const user = new usermodel(new_user);
            await user.save();
        } catch (err) {
            console.error("Signup Error:", err.message);
            throw err;
        }
    }

    async FindEmail(emil) {
        try {
            const findemail = await usermodel.findOne({ Email: emil });
            return findemail;
        } catch (err) {
            console.error("FindEmail Error:", err.message);
            throw err;
        }
    }

    async Passwordreset(newpass, old_id) {
        try {
            const user = await usermodel.findById(old_id);
            if (!user) return null;

            user.password = newpass;

            const updatedUser = await user.save();
            return updatedUser;
        } catch (err) {
            console.error("Passwordreset Error:", err.message);
            throw err;
        }
    }
}
