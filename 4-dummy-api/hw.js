import axios, { AxiosError } from 'axios';
var Gender;
(function (Gender) {
    Gender["male"] = "male";
    Gender["female"] = "female";
})(Gender || (Gender = {}));
// type GenderType = typeof Gender[keyof typeof Gender];
var BloodGroup;
(function (BloodGroup) {
    BloodGroup["zeroMinus"] = "O-";
    BloodGroup["zeroPlus"] = "O+";
    BloodGroup["AMinus"] = "A-";
    BloodGroup["APlus"] = "A+";
    BloodGroup["BMinus"] = "B-";
    BloodGroup["BPlus"] = "B+";
    BloodGroup["ABMinus"] = "AB-";
    BloodGroup["ABPlus"] = "AB+";
})(BloodGroup || (BloodGroup = {}));
var Role;
(function (Role) {
    Role["user"] = "user";
    Role["admin"] = "admin";
    Role["moderator"] = "moderator";
})(Role || (Role = {}));
async function fetchTodoData() {
    try {
        // 2. Pass the interface as a generic type parameter to axios.get()
        const response = await axios.get('https://dummyjson.com/users');
        return response.data.users;
    }
    catch (error) {
        if (error instanceof AxiosError) {
            console.error('Axios Error message:', error.message);
            console.error('Status code:', error.response?.status);
            return [];
        }
        else if (error instanceof Error) {
            console.error('Error message:', error.message);
            return [];
        }
        else {
            console.error('Unexpected error:', error);
            return [];
        }
    }
}
fetchTodoData().then(ar => ar.forEach(u => console.log(u.firstName)));
