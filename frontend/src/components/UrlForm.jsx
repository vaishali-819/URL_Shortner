import React, { useState } from "react";
// import axios from "axios";
import { createShortUrl } from "../api/shorturl.api.js";
import { useSelector } from 'react-redux'
// import { QueryClient } from '@tanstack/react-query'
import { queryClient } from '../main'
// import { useQueryClient } from "@tanstack/react-query";

const UrlForm = () => {
  const [url, setUrl] = useState("https://www.google.com");
  const [shortUrl, setShortUrl] = useState();
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(null);
  const [customSlug, setCustomSlug] = useState("")
  const {isAuthenticated} = useSelector((state) => state.auth)
  // const queryClient = useQueryClient()
  // console.log(url)
  // setValue("jj")

  const handleSubmit = async () => {
    //  fetch, axios, tanstack ko use kr skte h
    // event.preventDefalut();
    try {
      const shortUrl = await createShortUrl(url,customSlug);
      setShortUrl(shortUrl);
      queryClient.invalidateQueries({queryKey: ['userUrls']})
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  };

  //   const query = useQuery({ queryKey: ["todos"], queryFn: handleSubmit });
  // Mutations
  //   const mutation = useMutation({
  //     mutationFn: handleSubmit,
  //     onSuccess: () => {
  //       // Invalidate and refetch
  //       queryClient.invalidateQueries({ queryKey: ["todos"] });
  //     },
  //   });

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true); // 👈 change color
    setTimeout(() => setCopied(false), 2000); // reset after 2 seconds (optional)
  };

  return (
    <>
      <div className="flex flex-col space-y-4">
        {/* <label htmlFor="url" className='block text-sm font-medium text-gray'></label> */}
        <input
          type="url"
          placeholder="Paste your long URL here..."
          value={url}
          onInput={(event) => setUrl(event.target.value)}
          className="border-2 border-purple-300 rounded-xl px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-400 placeholder-gray-400"
          required
        />

        <button
          onClick={handleSubmit}
          type="submit"
          className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold py-2.5 rounded-xl shadow-md transition disabled:bg-gray-400"
        >
          {" "}
          Shorten URL
        </button>

        {error && (
          <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-md">
            {error}
          </div>
        )}

        {isAuthenticated && (
          <div className="mt-4">
            <label
              htmlFor="customSlug"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Custom URL (optional)
            </label>
            <input
              type="text"
              id="customSlug"
              value={customSlug}
              onChange={(event) => setCustomSlug(event.target.value)}
              placeholder="Enter custom slug"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        )}

        {shortUrl && (
          <div className="mt-6 p-4 rounded-xl bg-purple-50 border border-purple-200 text-center">
            <p className="text-gray-700 text-sm mb-2">Your shortened link 👇</p>
            <a
              href={shortUrl}
              target="_blank"
              rel="noreferrer"
              className="text-purple-700 font-semibold underline break-all"
            >
              {shortUrl}
            </a>

            <button
              onClick={handleCopy}
              className={`mt-3 text-sm text-white px-3 py-1.5 rounded-md transition ${
                copied
                  ? "bg-green-500 hover:bg-green-600"
                  : "bg-purple-500 hover:bg-purple-600"
              }`}
            >
              {copied ? "Copied ✅" : "Copy Link"}
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default UrlForm;
