

const userRepositoryInt = (repository) => {

  const getsellersproducts=(sellerId)=>repository.getsellersproducts(sellerId);
  const userExist=(email)=>repository.userExist(email);
  const create=(userDetails)=>repository.create(userDetails);
  const userProfile=(Id)=>repository.userProfile(Id);
  const removeFCMToken=(Id)=>repository.removeFCMToken(Id)
  const removeUseraccount=(Id)=>repository.removeUseraccount(Id)
  const updateCardoption=(Id)=>repository.updateCardoption(Id)
  const updateName=(Id,name)=>repository.updateName(Id,name)
  const updateNotifications=(Id,notifications)=>repository.updateNotifications(Id,notifications)
  const getallentertainmentdatas=()=>repository.getallentertainmentdatas()
  const getallfashiondatas=()=>repository.getallfashiondatas()
  const getalltechnologydatas=()=>repository.getalltechnologydatas()
  const getallpersonalcaredatas=()=>repository.getallpersonalcaredatas()
  const getalllearningdatas=()=>repository.getalllearningdatas()
  const updateCompanyemail=(id, companyName,email)=>repository.updateCompanyemail(id, companyName,email)
  const updateCompanyId=(id, companyName,frontCardUrl,backCardUrl)=>repository.updateCompanyId(id, companyName,frontCardUrl,backCardUrl)

    
  return {
    getsellersproducts,
    userExist,
    create,
    userProfile,
    removeFCMToken,
    removeUseraccount,
    updateCardoption,
    updateNotifications,
    updateName,
    getallentertainmentdatas,
    getallfashiondatas,
    getalltechnologydatas,
    getallpersonalcaredatas,
    getalllearningdatas,
    updateCompanyemail,
    updateCompanyId

  }
}

export default userRepositoryInt
