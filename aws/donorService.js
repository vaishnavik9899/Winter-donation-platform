// AWS SDK for JavaScript v3 (Open-Source) integration for donor & pickup requests
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";

const REGION = "ap-south-1"; // Mumbai region
const TABLE_NAME = "WinterBlanketDonations";

const client = new DynamoDBClient({ region: REGION });
const docClient = DynamoDBDocumentClient.from(client);

export function buildDonationPayload(donorName, address, blanketsCount) {
  return {
    donationId: `DON-${Date.now()}`,
    donorName,
    address,
    blanketsCount: Number(blanketsCount),
    status: "PICKUP_PENDING",
    createdAt: new Date().toISOString(),
  };
}

export async function saveDonationToDynamoDB(payload) {
  const command = new PutCommand({
    TableName: TABLE_NAME,
    Item: payload,
  });
  return docClient.send(command);
}
