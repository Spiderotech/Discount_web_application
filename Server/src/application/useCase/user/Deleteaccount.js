

const Deleteaccount = async(Id,repositories) => {

    try {

        const deleteuser =await repositories.removeUseraccount(Id)

        console.log(deleteuser,"data");
       
       

        return { status: true }

    } catch {
        return { message: 'Error deleteting user', status: false };

    }
  
}

export default Deleteaccount
