

const Warningnotification = async(Id,repositories) => {

    try {

        const sendnotification =await repositories.verificationWarning(Id)

        console.log(sendnotification,"data");
       
       

        return { status: true }

    } catch {
        return { message: 'Error deleteting user', status: false };

    }
  
}

export default Warningnotification
