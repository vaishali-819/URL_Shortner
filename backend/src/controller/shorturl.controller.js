import { getShortUrl } from "../dao/shorturl.js";
import {
  createShortUrlWithoutUser,
  createShortUrlWithUser,
} from "../services/shorturl.service.js";
import wrapAsync from "../utile/tryCatchWrapper.js";

export const createShortUrl = wrapAsync(async (req, res) => {
  const data = req.body
  // console.log(data)
  let shortUrl
  // console.log(req.user,"test")
  if (req.user) {
    shortUrl = await createShortUrlWithUser(data.url,req.user._id,data.slug)
  } else {
    shortUrl = await createShortUrlWithoutUser(data.url)
  }
  res.status(200).json({ shortUrl: process.env.APP_URL + shortUrl })
});

// export const createShortUrlAuth = wrapAsync(async (req, res) => {
//   const { url } = req.body;
//   const shortUrl = await createShortUrlWithUser(url, req.user._id);
//   res.status(200).json({ shortUrl: process.env.APP_URL + shortUrl });
// });

export const redirectFromShortUrl = wrapAsync(async (req, res) => {
  const { id } = req.params
  const url = await getShortUrl(id)
  if (!url) throw new Error("Short URL not Found")
  res.redirect(url.full_url)
});

// createCustomShortUrl
export const createCustomShortUrl = wrapAsync(async (req, res) => {
  const { url, slug } = req.body
  const shortUrl = await createShortUrlWithoutUser(url, customUrl)
  res.status(200).json({ shortUrl: process.env.APP_URL + shortUrl })
});
