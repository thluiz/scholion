---
title: "HTML5: record audio to file"
date: '2016-03-11T16:25:01-03:00'
category: webclip
summary: 'Answer points to a web demo that records audio in the browser and exposes JavaScript methods to export a WAV file and trigger its download.'
tags: ["html5-audio", "javascript", "file-download"]
has_commentary: false
generated_by: "openai/gpt-5.1"
sources:
  - title: "There is a fairly complete recording demo available at:http://webaudiodemos.apps"
    url: "http://stackoverflow.com/questions/16413063/html5-record-audio-to-file"
    kind: article
  - title: "Raw clipping (archived copy)"
    url: "https://github.com/thluiz/scholion/blob/main/clippings/2016-03/stackoverflow-com--html5-record-audio-in-browser-and-export.md"
    kind: repo
---

The answer references an existing web demo that records audio directly in the browser and then lets the user export and download the recorded sound. By inspecting that demo's source, one can see a JavaScript `Recorder` object that offers methods to export the recording as a WAV file and to initiate a download of the result.

## Reading notes

- A browser-based audio recording demo is available at `http://webaudiodemos.appspot.com/AudioRecorder/index.html`.
- The demo lets users record audio in the browser, then export and download what was recorded.
- Viewing the page source reveals JavaScript code with a `Recorder` object.
- The `Recorder` object includes an `exportWAV` method for creating a WAV file from the recording.
- The `Recorder` object also provides a `forceDownload` method to start downloading the exported audio file.
