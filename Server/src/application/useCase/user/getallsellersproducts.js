

const getallsellersproducts =async (repositories,sellerId) => {

    try {

        const sellerproductdata =await repositories.getsellersproducts(sellerId)

        console.log(sellerproductdata);
        return { status: true,sellerproductdata};

    } catch (err) {
        return { message: 'Error getting selection of all jobs', status: false, err };
    }
 
}

export default getallsellersproducts
