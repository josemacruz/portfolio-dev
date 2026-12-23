---
number: 5
title: "Private video that never touches the API"
summary: "How a recorded class reaches a student: queues, ffmpeg, object storage and signed URLs."
date: 2026-12-23
tags: ["Infrastructure", "Opositandos"]
---

A recorded class can last hours. If every playback went through the backend, a handful of students would take up the network and connections everything else needs. The design rule is simple: the API decides who can watch, but never carries the bytes.

## Preparing the recording

<ol class="flow"><li>Recording-ready notice</li><li>Queue</li><li>Download</li><li>ffmpeg</li><li>Object storage</li><li>Available</li></ol>

The notice only queues the job and replies. The worker does the rest, and each part of the class keeps its own state. If the third of four fails, the retry skips the ones that are ready.

The first ffmpeg step doesn’t re-encode: it copies the tracks and rearranges the file so playback can start without downloading it all. It’s quick and barely uses CPU. If the output is suspiciously small or ffmpeg hangs, the original is uploaded. **Optimising must never leave anyone without their class.**

The light version for slow connections does need re-encoding. It goes to a separate queue, one at a time and with limited threads, so it doesn’t compete with the API or delay new recordings.

## Delivering it

<ol class="flow"><li>Student requests the class</li><li>API checks access</li><li>Signed, temporary URL</li><li>Delivery network validates</li><li>Video</li></ol>

The URL carries a signature tied to one file and one moment. In this design, the network edge checks the signature before looking at the cache, for two reasons:

- An expired or altered link gets nothing, even if the video is already cached.
- The signature stays out of the cache key, so every student shares the same copy.

## Uploads go direct too

Large files take the opposite route: the API issues a temporary upload permission, the browser sends the file to storage and then confirms. The server keeps a small limit on request bodies, and uploads nobody finishes are cleaned up separately.

## Trade-offs

- Anyone holding a valid URL can use it until it expires. The signature limits time and file; it isn’t copy protection.
- Replacing a file means thinking about the cache. Publishing under a new name is safer than relying on a purge.
- Two fixed qualities are simpler than adaptive streaming, but switching between them isn’t automatic.
