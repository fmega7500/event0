import * as Yup from "yup";

export default async function AddVenueSchema(formData) {
  const data = {
    name: formData.get("name"),
    address: formData.get("address"),
    state: formData.get("state"),
  };

  const schema = Yup.object({
    name: Yup.string().required("Venue name is required").min(2).max(100),
    address: Yup.string().required("Address is required").min(5).max(150),
    state: Yup.string().required("State is required"),
  });


  try {
    await schema.validate(data, { abortEarly: false });
    return { success: true ,data:data};


  }catch (errors) {
    // console.log(errors);

    let newErrors = [];

    errors.inner.forEach(({path,message}) => {
        if( path != null ){
            newErrors.push(message);
        }
        
    });


    return { success: false, errors: newErrors}
  }



}
