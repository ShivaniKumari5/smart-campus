import axios from "axios";
import {
    ADDBOOKINGRES,
    ASSIGNRESOURCE,
    BASEURL,
    CHANGEBOOKINGSTATUS,
    DELETEBOOKINGRES,
    getToken,
    MARKRESOURCERETURN,
    READALLBOOKINGRES,
    READBOOKINGBYUSER,
    UPDATEBOOKINGRES,
} from "../../endPoints";

export function addBookingRes(data) {
    return axios.post(BASEURL + ADDBOOKINGRES, data, getToken());
}
export function readAllBookingRes() {
    return axios.get(BASEURL + READALLBOOKINGRES, getToken());
}
export function updateBookingRes(data) {
    return axios.post(BASEURL + UPDATEBOOKINGRES, data, getToken());
}
export function deleteBookingRes(_id) {
    return axios.post(BASEURL + DELETEBOOKINGRES, { _id: _id }, getToken());
}
export function assignResourceToEvent(data) {
    return axios.post(BASEURL + ASSIGNRESOURCE, data, getToken());
}
export function markResourceReturn(data) {
    return axios.post(BASEURL + MARKRESOURCERETURN, data, getToken());
}
export function changeBookingStatus(_id, status, approvedBy) {
    return axios.post(
        BASEURL + CHANGEBOOKINGSTATUS,
        { _id: _id, status: status, approvedBy: approvedBy },
        getToken()
    );
}
export function readBookingByUser(userId) {
    return axios.post(BASEURL + READBOOKINGBYUSER, { userId: userId }, getToken());
}
