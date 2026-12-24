import axios from "axios";
import { ADDRESOURCE, BASEURL, DELETERESOURCE, getToken, READALLRESOURCE, READRESOURCEBYID, UPDATERESOURCE } from "../../endPoints";

export function addResource(data){
    return axios.post(BASEURL+ADDRESOURCE,data,getToken())
}
export function updateResource(data){
    return axios.post(BASEURL+UPDATERESOURCE,data,getToken())
}

export function readAllResource(){
    return axios.get(BASEURL+READALLRESOURCE, getToken());
}
export function deleteResource(_id){
    return axios.post(BASEURL+DELETERESOURCE,{_id:_id}, getToken())
}
export function readResourceById(_id){
    return axios.post(BASEURL+READRESOURCEBYID,{_id:_id},getToken());
}
