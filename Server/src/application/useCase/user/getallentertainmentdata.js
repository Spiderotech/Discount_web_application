

const getallentertainmentdata =async (repositories) => {

    try {

        const sellerdata =await repositories.getallentertainmentdatas()

        console.log(sellerdata);
        return { status: true,sellerdata};

    } catch (err) {
        return { message: 'Error getting selection of all jobs', status: false, err };
    }
 
}

export default getallentertainmentdata
