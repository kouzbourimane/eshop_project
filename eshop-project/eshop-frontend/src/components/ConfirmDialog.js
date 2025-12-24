import React from 'react';
import './ConfirmDialog.css';
import ModalPortal from './ModalPortal';

const ConfirmDialog = ({ isOpen, title, message, onConfirm, onCancel, confirmText = "Confirmer", cancelText = "Annuler", type = "danger" }) => {
    if (!isOpen) return null;

    const overlayStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 99999, // Force highest priority
        backdropFilter: 'blur(2px)'
    };

    const modalStyle = {
        backgroundColor: 'white',
        padding: '30px',
        borderRadius: '8px',
        maxWidth: '400px',
        width: '90%',
        textAlign: 'center',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    };

    return (
        <ModalPortal>
            <div style={overlayStyle}>
                <div style={modalStyle}>
                    <h2 style={{ marginTop: 0, color: '#2c3e50' }}>{title}</h2>
                    <p style={{ margin: '20px 0', color: '#34495e' }}>{message}</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '25px' }}>
                        <button className="btn btn-secondary" onClick={onCancel}>
                            {cancelText}
                        </button>
                        <button
                            className={`btn btn-${type === 'danger' ? 'danger' : 'primary'}`}
                            onClick={onConfirm}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </ModalPortal>
    );
};

export default ConfirmDialog;
