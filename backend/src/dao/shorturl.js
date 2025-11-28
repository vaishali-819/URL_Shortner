import urlSchema from "../models/shorturl.model.js";
import { ConflictError } from "../utile/errorhandler.js";

export const saveShortUrl = async (shortUrl, longUrl, userId) => {
    // console.log(userId)
  try {
    const newUrl = new urlSchema({
      full_url: longUrl,
      short_url: shortUrl
    });
    if (userId) {
      newUrl.user = userId
    }
    await newUrl.save()
  } catch (err) {
    if (err.code == 11000) {
        throw new ConflictError("Short URL already exits")
    }
    throw new Error(err)
  }
};

export const getShortUrl = async (shortUrl) => {
  return await urlSchema.findOneAndUpdate(
    { short_url: shortUrl },
    { $inc: { clicks: 1 } }
  );
  // return await urlSchema.findOne({short_url:shortUrl})
};

export const getCustomShortUrl = async (slug) => {
  return await urlSchema.findOne({short_url:slug});
};


