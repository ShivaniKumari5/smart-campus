import axios from "axios";

import { ADDBOOKINGRES, ASSIGNRESOURCE, BASEURL, DELETEBOOKINGRES, getToken, MARKRESOURCERETURN, READALLBOOKINGRES, UPDATEBOOKINGRES } from "../../endPoints";

//import { ADDBOOKINGRES, BASEURL, DELETEBOOKINGRES, READALLBOOKINGRES, UPDATEBOOKINGRES, CHANGEBOOKINGSTATUS, READBOOKINGBYUSER, getToken } from "../../endPoints";
//>>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81

export function addBookingRes(data){
    return axios.post(BASEURL+ADDBOOKINGRES,data,getToken());
}
export function readAllBookingRes(){
    return axios.get(BASEURL+READALLBOOKINGRES,getToken());
}
export function updateBookingRes(data){
    return axios.post(BASEURL+UPDATEBOOKINGRES,data,getToken());
}
export function deleteBookingRes(_id){

    return axios.post(BASEURL+DELETEBOOKINGRES,{_id:_id});
}
export function assignResourceToEvent(data){
    return axios.post(BASEURL+ASSIGNRESOURCE,data);
}
export function markResourceReturn(data){
    return axios.post(BASEURL+MARKRESOURCERETURN,data);
}

    // return axios.post(BASEURL+DELETEBOOKINGRES,{_id:_id},getToken());

export function changeBookingStatus(_id,status,approvedBy){
    return axios.post(BASEURL+CHANGEBOOKINGSTATUS,{_id:_id,status:status,approvedBy:approvedBy},getToken());
}
export function readBookingByUser(userId){
    return axios.post(BASEURL+READBOOKINGBYUSER,{userId:userId},getToken());
}
//>>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
