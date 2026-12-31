# S3-Compatible Object Storage

`src/lib/s3.ts` provides a lazy, vendor-neutral S3 client that works across AWS S3, Cloudflare R2, MinIO, and RustFS via standard environment variables.

## Write This / Not That

| Write | Not | Why |
| :--- | :--- | :--- |
| `createPresignedUploadUrl(key, contentType, 300)` | Buffering multi-MB uploads in API memory | Direct client-to-bucket transfer protects API memory and latency |
| `S3_ENDPOINT` + `S3_FORCE_PATH_STYLE=true` for local MinIO/RustFS | Hardcoding AWS or vendor hostnames in code | Same code runs locally and in any cloud |
| Server-generated UUID object keys (`uploads/${userId}/${crypto.randomUUID()}`) | Using raw user-supplied filenames as keys | Prevents path traversal and object overwrite bugs |
