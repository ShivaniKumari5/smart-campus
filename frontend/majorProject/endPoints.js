export const LOGIN = "/login";
export const REGISTER = "/registerUser";
//export const BASEURL ="https://smart-campus-rhc6.onrender.com/index";

// export const BASEURL = "https://smart-campus-rhc6.onrender.com/index";


export const BASEURL = "https://smart-campus-rhc6.onrender.com/index";

export const AI_BASEURL = "https://smart-campus-rhc6.onrender.com";
export const AI_CHAT = "/api/ai/ask";


export const getToken=()=>{
    const token=localStorage.getItem("token");

    const obj={
            authorization:token
    }

    return {headers:obj}
}

export const READALLUSER = "/readAllUser";
export const UPDATEUSER ="/updateUser";
export const DELETEUSER ="/deleteUser";
export const ADDUSER ="/addUser";

export const ADDEVENT ="/addEvent";
export const READONEEVENT ="/readAllEvent";
export const READALLEVENT ="/readAllEvent";
export const READEVENTBYID ="/readEventById";
export const UPDATEEVENT ="/updateEvent";
export const DELETEEVENT ="/deleteEvent";

export const ADDNOTICE="/addNotice";
export const READALLNOTICE="/readAllNotice";
export const READNOTICEBYID="/readNoticeById";
export const UPDATENOTICE="/updateNotice";
export const DELETENOTICE="/deleteNotice";

export const ADDCOMPLAINT ="/addComplaint";
export const READALLCOMPLAINT ="/readAllComplaint";
export const READCOMPLAINTBYID ="/readComplaintById";
export const UPDATECOMPLAINT ="/updateComplaint";
export const DELETECOMPLAINT ="/deleteComplaint";

export const ADDRESOURCE ="/addresources";
export const READALLRESOURCE ="/readAllRes";
export const READRESOURCEBYID ="/readResById";
export const UPDATERESOURCE ="/updateRes";
export const DELETERESOURCE ="/deleteRes";

export const ADDBOOKINGRES ="/addResBooking";
export const READALLBOOKINGRES ="/readAllResBooking";
export const READBOOKINGRESBYID ="/readResBookingById";
export const UPDATEBOOKINGRES ="/updateResBooking";
export const DELETEBOOKINGRES ="/deleteResBooking";
export const ASSIGNRESOURCE ="/assignResource";
export const MARKRESOURCERETURN ="/markResourceReturn";

export const ADDCOMPETITION ="/addComp";
export const READALLCOMPETITION ="/readAllComp";
export const UPDATECOMPETITION ="/updateComp";
export const DELETECOMPETITION ="/deleteComp";

export const ADDCOMPREGISTRATION ="/addReg";
export const READALLCOMPREGISTRATION="/readAllReg";
export const UPDATEREGISTRATION="/updateReg";
export const DELETEREGISTRATION="/deleteReg";

// <<<<<<< HEAD




// =======
// >>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
export const READCOMPBYID ="/readCompById";
export const READCOMPBYFACULTY ="/readCompByFaculty";
export const READREGBYID ="/readRegById";
export const READREGBYCOMP ="/readRegByComp";
export const READREGBYUSER ="/readRegByUser";
export const CHANGEREGSTATUS ="/changeRegStatus";
export const DECLARERESULT ="/declareResult";

export const CHANGEBOOKINGSTATUS ="/changeBookingStatus";
export const READBOOKINGBYUSER ="/readBookingByUser";

export const READUSERBYID ="/readUserById";
export const READCOMPLAINTBYUSER ="/readComplaintByUser";
//<<<<<<< HEAD
//export const READCOMPLAINTBYFACULTY ="/readComplaintByFaculty";
//=======
export const READCOMPLAINTBYFACULTY ="/readComplaintByFaculty";
//>>>>>>> eccdcd52ed481c11af1b017722fbf0a2b4d1ca81
