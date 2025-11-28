
export const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    // secure: true,
    sameSite: "Lax",
    maxAge: 1000 * 60 * 60, // 1 hour
    // maxAge: 1000 * 60 * 60 * 2, // 2 hours

    // maxAge: 1000 * 60 * 5, //5 min
    // maxAge: 1000 * 60 * 60 * 24 * 7, //1 week
}