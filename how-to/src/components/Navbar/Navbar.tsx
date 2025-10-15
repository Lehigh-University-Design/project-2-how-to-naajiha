import styles from './Navbar.module.css';

function Navbar(){
    
    
    return(
        <>
            <div className={styles.navbar}>
                <div className={styles.navLeft}>
                    <span>✦</span>
                    <span>Bangla Bari</span>
                </div>
                <div className={styles.navRight}>
                <a href="history.html">History</a>
                <a href="index.html">Practice</a>
                <a href="reference.html">Reference</a>
                </div>
            </div>
            <hr className={styles.divider}></hr>
            
        </>
    )
}

export default Navbar;