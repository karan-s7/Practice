
    
        // Add this function to handle form submission and add data to the table
        // Add this function to handle form submission and add data to the table
        function submitform() {
            document.getElementById('userDataForm').addEventListener('submit', function(event) {
                event.preventDefault();
                var name = document.getElementById('name').value;
                var age = document.getElementById('age').value;
                var number = document.getElementById('number').value;

                if (name === "" || age === "" || number === "") {
                    alert("Please fill the form");
                    return;
                }

                var table = document.getElementById('userDataTable').getElementsByTagName('tbody')[0];
                var row = table.insertRow(-1);
                var cell1 = row.insertCell(0);
                var cell2 = row.insertCell(1);
                var cell3 = row.insertCell(2);

                cell1.innerHTML = name;
                cell2.innerHTML = age;
                cell3.innerHTML = number;

                document.getElementById('userDataForm').reset();
            });
        }
