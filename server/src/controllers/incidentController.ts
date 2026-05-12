import { Request, Response } from "express";
import { ddb } from "../config/dynamodb";
import {
  PutCommand,
  ScanCommand,
  UpdateCommand,
  DeleteCommand,
} from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";

/**
 * CREATE INCIDENT
 */
export const createIncident = async (req: Request, res: Response) => {
  try {
    const { title, description, severity, assignedTo } = req.body;

    const newIncident = {
      id: uuidv4(),
      title,
      description,
      severity,
      status: "Open",
      assignedTo: assignedTo || "Unassigned",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    await ddb.send(
      new PutCommand({
        TableName: "Incidents",
        Item: newIncident,
      })
    );

    res.status(201).json({
      message: "Incident created successfully",
      incident: newIncident,
    });
  } catch (error) {
    res.status(500).json({ message: "Error creating incident", error });
  }
};

/**
 * GET ALL INCIDENTS
 */
export const getIncidents = async (req: Request, res: Response) => {
  try {
    const data = await ddb.send(
      new ScanCommand({
        TableName: "Incidents",
      })
    );

    res.json(data.Items);
  } catch (error) {
    res.status(500).json({ message: "Error fetching incidents", error });
  }
};

/**
 * UPDATE INCIDENT
 */
export const updateIncident = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status, assignedTo } = req.body;

    await ddb.send(
      new UpdateCommand({
        TableName: "Incidents",
        Key: { id },
        UpdateExpression:
          "set #s = :s, assignedTo = :a, updatedAt = :u",
        ExpressionAttributeNames: {
          "#s": "status",
        },
        ExpressionAttributeValues: {
          ":s": status,
          ":a": assignedTo,
          ":u": new Date().toISOString(),
        },
      })
    );

    res.json({ message: "Incident updated successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error updating incident", error });
  }
};

/**
 * DELETE INCIDENT
 */
export const deleteIncident = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    await ddb.send(
      new DeleteCommand({
        TableName: "Incidents",
        Key: { id },
      })
    );

    res.json({ message: "Incident deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting incident", error });
  }
};