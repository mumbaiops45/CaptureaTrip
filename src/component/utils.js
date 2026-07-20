// A simple, pure JavaScript function that runs safely on both Server and Client sides
export const convertToSlug = (text) => 
  text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "");