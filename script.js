// Diccionario
const REGISTER_COMPONENT = {
    ELEMENTS: {
        FORM: document.querySelector('#register-form'),
        LIST: [],
        FORM_STATUS: document.querySelector('#form-status')
    }
}
REGISTER_COMPONENT.ELEMENTS.FORM.addEventListener('submit', handleSubmitNewRegister)

function handleSubmitNewRegister(event) {
    // el formulario por defecto recarga la pagina, entonces lo evito
    event.preventDefault()

    // tomo el elemento desencadenante del evento submit
    // para analizar los valores ingresados
    console.log(event.target.name.value)
    const new_register_name = event.target.name.value
    console.log(event.target.age.value)
    const new_register_age = event.target.age.value

    const form_status = {
        ok: false,
        message: null
    }

    if (!new_register_name || !new_register_age) {
        form_status.ok = false
        form_status.message = 'Por favor completar todos los datos'

        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.remove('error')
        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.add('warning')
        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.remove('success')

    }
    else if (new_register_age < 18) {
        form_status.ok = false
        form_status.message = `Lo sentimos ${new_register_name}, debes ser mayor de edad`

        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.add('error')
        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.remove('warning')
        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.remove('success')
    }
    else {
        form_status.ok = true
        form_status.message = `Bienvenido ${new_register_name}, tienes acceso al evento`

        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.remove('error')
        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.remove('warning')
        REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.classList.add('success')

        // informe para el sistema
        console.log(`Nuevo registro al evento!\n${new_register_name}, ${new_register_age}`)
        REGISTER_COMPONENT.ELEMENTS.LIST.push({ new_register_name, new_register_age })
        console.log(REGISTER_COMPONENT.ELEMENTS.LIST)
    }

    // inserto el mensaje correspondiente en la pagina
    REGISTER_COMPONENT.ELEMENTS.FORM_STATUS.innerHTML = form_status.message

}
