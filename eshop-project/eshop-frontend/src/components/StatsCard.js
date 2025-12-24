import React from 'react';

const StatsCard = ({ title, value, icon, color, subtext }) => {
    return (
        <div className="stat-card" style={{ borderLeft: `5px solid ${color}` }}>
            <div className="stat-content">
                <h3>{title}</h3>
                <div className="value">{value}</div>
                {subtext && <div className="subtext">{subtext}</div>}
            </div>
            {icon && (
                <div className="stat-icon" style={{ color: color }}>
                    <i className={icon}></i>
                </div>
            )}
        </div>
    );
};

export default StatsCard;
