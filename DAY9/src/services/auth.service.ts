import prisma from "../lib/prisma.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const registerUser = async (name: string, email: string, password: string) => {
    const existingUser = await prisma.user.findUnique({ where: {email} });

    if(existingUser){
        throw new Error("Email already in use");
    }

    const hashPassword = await bcrypt.hash(password, 10);
    
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashPassword
        },

        select: {
            id: true,
            name: true,
            email: true,
            createdAt: true
        }
    });

    return user;
}

const loginUser = async (email: string, password: string) => {
    const User = await prisma.user.findUnique({where: {email} });

    if(!User){
        throw new Error("Log IN First");
    }

    const matchPasscode = await bcrypt.compare(password, User.password);

    if (!matchPasscode) {
        throw new Error("Invalid email or password");
    }

    const accessToken = jwt.sign(
        { userId: User.id },
        process.env.ACCESS_TOKEN as string,
        { expiresIn: "15m" }
    );

    const refreshToken = jwt.sign(
        {userId: User.id},
        process.env.REFRESH_TOKEN as string,
        {expiresIn: "7d"}
    );

    await prisma.refreshToken.create({
        data: {
            token: refreshToken,
            userId: User.id,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
        }
    });

    return {
        accessToken,
        refreshToken,
        User: {
            id: User.id,
            name: User.name,
            email: User.email
        }
    }
}

const logoutUser = async (refreshToken: string) => {
    if (!refreshToken) {
        throw new Error("Refresh token is required to log out");
    }

    // Mark the refresh token as revoked in PostgreSQL
    await prisma.refreshToken.updateMany({
        where: { token: refreshToken },
        data: { revoked: true }
    });

    return { success: true, message: "Logged out successfully" };
};

export { registerUser, loginUser, logoutUser };
