import ImageKit, { toFile } from "@imagekit/nodejs";

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function imageKit(file_data) {

  const response = await client.files.upload({
    file: await toFile(file_data.buffer, file_data.originalname),
    fileName: file_data.originalname,
  });
    
  return response.url;
}

export default imageKit;
