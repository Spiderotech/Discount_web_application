

const SubmitId = async(id, companyName,frontCardUrl,backCardUrl,repositories) => {

    try {

        const verifyuser =await repositories.updateCompanyId(id, companyName,frontCardUrl,backCardUrl)

        console.log(verifyuser,"data");
       
       

        return { status: true ,verifyuser}

    } catch {
        return { message: 'Error verify user', status: false };

    }
  
}

export default SubmitId
