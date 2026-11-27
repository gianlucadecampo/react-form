import Form from '../ui/Form'
import ValutationForm from '../ui/ValutationForm'
import PreventiveForm from '../ui/PreventiveForm'
import RestaurantBookingForm from '../ui/RestaurantBookingForm'
import ContactForm from '../ui/ContactsForm'

export default function Body() {
    return (
        //form con props
        <>
            <Form use='Newsletter' type='email' message='Thanks for compiling our Newsletter!'
                errorMessage='Thanks for compiling our Newsletter!' />
            <Form use='Promotional code' type='text' message='The code is valid, the discount is 15%'
                expectedCode='H23dxo9Pld6S33rWx' errorMessage='The code is invalid!' />
            <ValutationForm />
            <PreventiveForm />
            <RestaurantBookingForm />
            <ContactForm />
        </>
    )
}
