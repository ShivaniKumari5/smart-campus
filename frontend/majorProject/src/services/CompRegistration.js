import axios from "axios";
// <<<<<<< HEAD
import {ADDCOMPREGISTRATION, BASEURL, DELETEREGISTRATION, getToken,  READALLCOMPREGISTRATION,  UPDATEREGISTRATION,CHANGEREGSTATUS, DECLARERESULT,READREGBYCOMP, READREGBYID, READREGBYUSER, }
 from "../../endPoints";
// =======
//import {ADDCOMPREGISTRATION, BASEURL, CHANGEREGSTATUS, DECLARERESULT, DELETEREGISTRATION, getToken,  READALLCOMPREGISTRATION, READREGBYCOMP, READREGBYID, READREGBYUSER, UPDATEREGISTRATION } from "../../endPoints";
//>>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81

export function addCompReg(data){
    return axios.post(BASEURL+ADDCOMPREGISTRATION,data,getToken());
}
export function readAllReg(){
    return axios.get(BASEURL+READALLCOMPREGISTRATION,getToken());
}
export function updateReg(data){
    return axios.post(BASEURL+UPDATEREGISTRATION,data,getToken());
}
export function deleteReg(_id){
    return axios.post(BASEURL+DELETEREGISTRATION,{_id:_id},getToken());
}
// <<<<<<< HEAD
// =======

// >>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
export function readRegById(_id){
    return axios.post(BASEURL+READREGBYID,{_id:_id},getToken());
}
export function readRegByComp(competitionId){
    return axios.post(BASEURL+READREGBYCOMP,{competitionId:competitionId},getToken());
}
export function readRegByUser(userId){
    return axios.post(BASEURL+READREGBYUSER,{userId:userId},getToken());
}
export function changeRegStatus(_id,status,facultyId){
    return axios.post(BASEURL+CHANGEREGSTATUS,{_id:_id,status:status,facultyId:facultyId},getToken());
}
export function declareResult(_id,position,facultyId){
    return axios.post(BASEURL+DECLARERESULT,{_id:_id,position:position,facultyId:facultyId},getToken());
//<<<<<<< HEAD
}
// =======
// }
// >>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
