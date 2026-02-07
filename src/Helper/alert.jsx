import Swal from 'sweetalert2/dist/sweetalert2.js'
import 'sweetalert2/src/sweetalert2.scss'

const alert = (props) => {
     return (
          Swal.fire({
               position: 'center',
               title: props.title,
               text: props.text,
               html: props.html,
               width: props.width,
               icon: props.icon,
               confirmButtonText: props.confirmButton,
               timer: props.timer,
               showCloseButton: true,
          })
     )
}

export default alert