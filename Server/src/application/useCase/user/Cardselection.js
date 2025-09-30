

const Cardselection = async(Id,repositories) => {

    try {

        const deleteuser =await repositories.updateCardoption(Id)

        console.log(deleteuser,"data");
       
       

        return { status: true }

    } catch {
        return { message: 'Error updating card status', status: false };

    }
  
}

export default Cardselection
