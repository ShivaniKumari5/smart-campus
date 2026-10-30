import axios from "axios";
import { ADDCOMPLAINT, BASEURL, DELETECOMPLAINT, READALLCOMPLAINT, UPDATECOMPLAINT } from "../../endPoints";

export function addComplaint(data){
    return axios.post(BASEURL+ADDCOMPLAINT,data);
}
export function readAllComplaint(){
    return axios.get(BASEURL+READALLCOMPLAINT);
}
export function updateComp(data){
    return axios.post(BASEURL+UPDATECOMPLAINT,data);
}
export function deleteComplaint(_id){
    return axios.post(BASEURL+DELETECOMPLAINT,{_id:_id});
}
