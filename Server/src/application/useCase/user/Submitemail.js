

const Submitemail = async(id, companyName,email,repositories) => {

    try {

        const verifyuser =await repositories.updateCompanyemail(id, companyName,email)

        console.log(verifyuser,"data");
       
       

        return { status: true ,verifyuser}

    } catch {
        return { message: 'Error verify user', status: false };

    }
  
}

export default Submitemail
