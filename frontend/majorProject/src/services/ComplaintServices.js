// import axios from "axios";
import {
  ADDCOMPLAINT,
  BASEURL,
  DELETECOMPLAINT,
  READALLCOMPLAINT,
  UPDATECOMPLAINT,
  getToken,
  READCOMPLAINTBYUSER,
  READCOMPLAINTBYID,
  READCOMPLAINTBYFACULTY,
} from "../../endPoints";

export function addComplaint(data) {
  return axios.post(BASEURL + ADDCOMPLAINT, data, getToken());
}

export function readAllComplaint() {
  return axios.get(BASEURL + READALLCOMPLAINT, getToken());
}

export function updateComp(data) {
  return axios.post(BASEURL + UPDATECOMPLAINT, data, getToken());
}

export function deleteComplaint(id) {
  return axios.post(BASEURL + DELETECOMPLAINT, { _id: id }, getToken());
}

export function readComplaintByUser(userId) {
  return axios.post(
    BASEURL + READCOMPLAINTBYUSER,
    { userId },
    getToken()
  );
}

export function readComplaintById(id) {
  return axios.post(
    BASEURL + READCOMPLAINTBYID,
    { _id: id },
    getToken()
  );
}

export function readComplaintByFaculty(facultyId) {
  return axios.post(
    BASEURL + READCOMPLAINTBYFACULTY,
    { facultyId },
    getToken()
  );
}