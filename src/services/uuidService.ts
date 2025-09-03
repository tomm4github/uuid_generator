import AWS from 'aws-sdk';
import { v4 as uuidv4 } from 'uuid';

const dynamoDb = new AWS.DynamoDB.DocumentClient({
  region: process.env.AWS_REGION || 'us-east-1',
});

const TABLE_NAME = process.env.DYNAMODB_TABLE || 'UUIDs';

export async function createUuid(info: any) {
  const id = uuidv4();
  const item = { id, info };
  await dynamoDb.put({ TableName: TABLE_NAME, Item: item }).promise();
  return item;
}

export async function getUuid(id: string) {
  const result = await dynamoDb.get({ TableName: TABLE_NAME, Key: { id } }).promise();
  return result.Item;
}

export async function updateUuid(id: string, info: any) {
  const item = { id, info };
  await dynamoDb.put({ TableName: TABLE_NAME, Item: item }).promise();
  return item;
}

export async function patchUuid(id: string, info: any) {
  // Only update provided fields in info
  const updateExpression = [];
  const expressionAttributeNames: any = {};
  const expressionAttributeValues: any = {};
  for (const key in info) {
    updateExpression.push(`#${key} = :${key}`);
    expressionAttributeNames[`#${key}`] = `info.${key}`;
    expressionAttributeValues[`:${key}`] = info[key];
  }
  const UpdateExpression = 'SET ' + updateExpression.join(', ');
  await dynamoDb.update({
    TableName: TABLE_NAME,
    Key: { id },
    UpdateExpression,
    ExpressionAttributeNames: expressionAttributeNames,
    ExpressionAttributeValues: expressionAttributeValues,
    ReturnValues: 'ALL_NEW',
  }).promise();
  return getUuid(id);
}

export async function deleteUuid(id: string) {
  await dynamoDb.delete({ TableName: TABLE_NAME, Key: { id } }).promise();
}
