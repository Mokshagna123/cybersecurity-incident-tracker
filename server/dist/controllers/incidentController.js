"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteIncident = exports.updateIncident = exports.getIncidents = exports.createIncident = void 0;
const dynamodb_1 = require("../config/dynamodb");
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
const uuid_1 = require("uuid");
/**
 * CREATE INCIDENT
 */
const createIncident = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { title, description, severity, assignedTo } = req.body;
        const newIncident = {
            id: (0, uuid_1.v4)(),
            title,
            description,
            severity,
            status: "Open",
            assignedTo: assignedTo || "Unassigned",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };
        yield dynamodb_1.ddb.send(new lib_dynamodb_1.PutCommand({
            TableName: "Incidents",
            Item: newIncident,
        }));
        res.status(201).json({
            message: "Incident created successfully",
            incident: newIncident,
        });
    }
    catch (error) {
        res.status(500).json({ message: "Error creating incident", error });
    }
});
exports.createIncident = createIncident;
/**
 * GET ALL INCIDENTS
 */
const getIncidents = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield dynamodb_1.ddb.send(new lib_dynamodb_1.ScanCommand({
            TableName: "Incidents",
        }));
        res.json(data.Items);
    }
    catch (error) {
        res.status(500).json({ message: "Error fetching incidents", error });
    }
});
exports.getIncidents = getIncidents;
/**
 * UPDATE INCIDENT
 */
const updateIncident = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const { status, assignedTo } = req.body;
        yield dynamodb_1.ddb.send(new lib_dynamodb_1.UpdateCommand({
            TableName: "Incidents",
            Key: { id },
            UpdateExpression: "set #s = :s, assignedTo = :a, updatedAt = :u",
            ExpressionAttributeNames: {
                "#s": "status",
            },
            ExpressionAttributeValues: {
                ":s": status,
                ":a": assignedTo,
                ":u": new Date().toISOString(),
            },
        }));
        res.json({ message: "Incident updated successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "Error updating incident", error });
    }
});
exports.updateIncident = updateIncident;
/**
 * DELETE INCIDENT
 */
const deleteIncident = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        yield dynamodb_1.ddb.send(new lib_dynamodb_1.DeleteCommand({
            TableName: "Incidents",
            Key: { id },
        }));
        res.json({ message: "Incident deleted successfully" });
    }
    catch (error) {
        res.status(500).json({ message: "Error deleting incident", error });
    }
});
exports.deleteIncident = deleteIncident;
