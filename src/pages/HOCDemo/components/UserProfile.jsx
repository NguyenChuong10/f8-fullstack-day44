import withLoading from "../../../hoc/withLoading";


function UserProfile() {
    const User = {
        name : "Nguyên Chương" ,
        age : 23,
        sex : "nam"
    }
    return(
        <div>
            <h3>Danh sách người dùng</h3>
            <p>tên : {User.name}</p>
            <p>tuổi : {User.age}</p>
            <p>sex : {User.sex}</p>
        </div>
    );
}

const UseProfileWithLoading = withLoading(UserProfile);

export default UseProfileWithLoading;