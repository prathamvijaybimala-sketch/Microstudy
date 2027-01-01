# MicroRecall

Open **Add to my notes** for 40 exam additions, **Exam topics** for 27 standalone answers and **Quick sweep** for 78 lower-priority readings. **Past papers** filters the 60 groups by marks. **Syllabus** follows 81 chapters and ten annexures.

After reading your notes, choose **Exam notes** for a longer answer, **Added information** for missing points in an existing lesson, or **Short notes** for a quick comparison. Search includes clinical clues. Mark reading and recall separately. The guide numbers refer to topic groups and printed textbook references identify related reading. These are selective educational summaries. Clinical guidance can change.

## Detailed notes and Summary

Each of the 145 entries has a **Detailed notes** sheet with numbered points, section headings, flowcharts and printed textbook references. **Summary** keeps the earlier text. Search covers the new sheets, and the revision schedule and progress keys are unchanged.

The repository and public APK include original study outlines and diagrams. A personal offline build can also bundle scans and selected textbook extracts. In that build, printed page tags identify excerpts and **Book lines only** hides the added study points and diagrams. Keep private material outside this repository. The textbook edition is for exam revision. Check current clinical guidance separately.

## Android

Open [the newest APK](https://github.com/prathamvijaybimala-sketch/Microstudy/releases/latest/download/MicroRecall.apk) after a successful release. Download it on Android and open the file. If asked, allow installation for your browser or file manager only while installing a build you trust. This personal build uses debug signing. A new build may require uninstalling the previous copy. First use **Progress → Export**, save the JSON outside the app, then import it after reinstalling.

All written notes, quizzes and cards are bundled. To add the scans, open **My notes** and select the matching private ZIP without unzipping it. Keep the screen open during import. The pack stays on your device. Clearing app storage removes progress and imported images. No PDF or private pack belongs in this repo. Web and Android progress are separate and can be transferred with JSON.

## Develop

Use Node 22, Java 21, Android SDK 35 and a Linux or macOS shell. Run `npm install`, `npm test`, then `npm run android`. The last command creates or syncs the native Capacitor project and assembles the debug APK under `android/app/build/outputs/apk/debug/`. CI verifies the signature and bundled data before publishing. The www directory is also usable on an HTTPS static host.

[Content and release checklist](TODO.md) · [Lucide licence](www/lucide-license.txt)

## Efficient revision

Start with **Priority pass**. It includes 25 frequent or high-mark topics. Attempt the opening question from memory, expand the note if needed and record your recall. Use **Written practice** for six original sets with 30 self-marked points each. Incorrect topics return to review. Answer drafts stay on your device and are included in your progress export. A practice score is specific to these questions and is not a university result.

[See the topic and reference map](COVERAGE.md)
