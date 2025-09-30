

const Updatename = async(Id,name,repositories) => {

    try {

        const deleteuser =await repositories.updateName(Id,name)

        console.log(deleteuser,"data");
       
       

        return { status: true }

    } catch {
        return { message: 'Error deleteting user', status: false };

    }
  
}

export default Updatename
