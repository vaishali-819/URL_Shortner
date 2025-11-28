import { generateNanoId } from "../utile/helper.js";
 import shortUrl from "../models/shorturl.model.js";
import { getCustomShortUrl, saveShortUrl } from "../dao/shorturl.js";
import urlSchema from "../models/shorturl.model.js";

export const createShortUrlWithoutUser = async (url) => {
    const shortUrl = generateNanoId(7);
    if (!shortUrl) throw new Error("Short URL not generated");
    await saveShortUrl(shortUrl, url);
    return shortUrl
};

export const createShortUrlWithUser = async (url, userId, slug=null) => {
  const shortUrl = slug || generateNanoId(7);
  // console.log(shortUrl)
  // if (slug) {
    
  
  const exists = await getCustomShortUrl(slug)
  // console.log(exists)
  if(exists) throw new Error("This custom url already exists")
  // }
  await saveShortUrl(shortUrl, url, userId);
  return shortUrl
};


