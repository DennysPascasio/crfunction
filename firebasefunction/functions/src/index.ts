/**
 * Import function triggers from their respective submodules:
 *
 * import {onCall} from "firebase-functions/v2/https";
 * import {onDocumentWritten} from "firebase-functions/v2/firestore";
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

import {onRequest} from "firebase-functions/v2/https";
import * as logger from "firebase-functions/logger";

// Start writing functions
// https://firebase.google.com/docs/functions/typescript

// export const helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });

exports.helloWorldFBGH = onRequest({
  preserveExternalChanges: true,
  concurrency: 5,
  timeoutSeconds: 30,
  memory: "1GiB",
  region: "us-east1",
  minInstances: 0,
  maxInstances: 10,
  invoker: "public",
  serviceAccount: "crjob-vpcsc@dennysp-dev.iam.gserviceaccount.com",
}, (request, response) => {
  logger.info("Hello logs!", {structuredData: true});
  response.send("Hello from Firebase!!");
});
