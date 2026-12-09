const Students = ({ students = []}) => {
    if (students.length === 0) {
        return <p>Students Are Not Found</p>;
    }
    return (
        <ul>
            {
             students.map(({ name, batch = 22, isActive, id }, index) => (
                    <li className='list-item' key={`${id}-${index}`}>
                        <p>name: {name}</p>
                        <p>batch: {batch}</p>
                        <button style={{ backgroundColor: isActive ? "red" : "green", color: 'white' }}>
                            {isActive ? "Deactivate" : "Activate"}</button>
                    </li>
                ))}
        </ul>
    );
};

export default Students;
