import { useId, useState } from "react";
import Modal from "../Modal/modal";
import { Form } from "./form";

const CreateResultModal = () => {
    const [openModal, setOpenModal] = useState(false);

    const openModalHandler = () => {
        setOpenModal(true);
    }
    const closeModalHandler = () => {
        setOpenModal(false);
    }

    return (
        <>
            <div className="add-new-result-wrapper">
                <button id="createResultBtn" className="text-sm bg-slate-400 hover:opacity-50 rounded-sm h-12 table-cell align-middle w-auto p-4" onClick={openModalHandler}>Create Result</button>
                <Modal open={openModal} onClose={closeModalHandler}>
                    <Form />
                </Modal>
            </div>
        </>
    )
}

export default CreateResultModal;