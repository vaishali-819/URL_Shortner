import wrapAsync from "../utile/tryCatchWrapper.js"
import { getAllUserUrlsDao } from "../dao/user.dao.js"

// import { getShortUrl } from "../dao/shorturl.js"

export const getAllUserUrls = wrapAsync(async (req, res) => {
    const {_id} = req.user
    const urls = await getAllUserUrlsDao(_id)
    // const urls = await getShortUrl(_id)
    res.status(200).json({message:"success",urls})
})  