/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

var BASE_URL = $("#BASE_URL").val();

$(document).ready(function () {
	
	$.ajaxSetup({
        headers: { 'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content') }
    });
	
//    showImagesDetails();
//    showEmployeesEquipment();
    //preventRegister();
	
	// TIME PICKER
	$('.timepicker').timepicker({
		timeFormat: 'H:mm',
		interval: 15,
		minTime: '5',
		//maxTime: '23',
		maxHour: '24',
		//defaultTime: $(this).val(),
		startTime: '00:00',
		dynamic: false,
		dropdown: true,
		scrollbar: true
	});
	
});


(function () {
    $(".panel").on("show.bs.collapse hide.bs.collapse", function (e) {
        if (e.type == 'show') {
            $(this).addClass('active');
        } else {
            $(this).removeClass('active');
        }
    });

}).call(this);


function setImageToPreview(Filename, BaseURL, SliderID) {
    Filename = Filename.replace("č", "c");
    Filename = Filename.replace("Č", "C");
    Filename = Filename.replace("š", "s");
    Filename = Filename.replace("Š", "s");
    Filename = Filename.replace("ž", "z");
    Filename = Filename.replace("Ž", "z");
    Filename = Filename.replace("ć", "c");
    Filename = Filename.replace("Č", "c");
    Filename = Filename.replace("*", "");
    Filename = Filename.replace(" ", "");
    Filename = Filename.replace("-", "");
    Filename = Filename.replace("_", "");
    Filename = Filename.replace("?", "");
    Filename = Filename.replace("[", "");
    Filename = Filename.replace("]", "");
    Filename = Filename.replace("/", "");
    Filename = Filename.replace("%", "");
    Filename = Filename.replace("!", "");
    Filename = Filename.replace("'", "");
    Filename = Filename.replace("`", "");
    Filename = Filename.replace("\"", "");
    Filename = Filename.replace(",", "");
    Filename = Filename.replace("&", "");
    Filename = Filename.replace(/\s+/g, '');
    Filename = Filename.replace(/-+/g, '');
    Filename = Filename.replace(/_+/g, '');

    var randID = $.now();

    var IMGPath = BaseURL + "/uploads/" + SliderID + "/" + Filename;
    $("#ImageName").val(IMGPath);
    $("#Preview").css('background-image', 'url("' + IMGPath + '?rand=' + randID + '")');

    var Save = $("#Preview");
    $("#Preview").remove();

    $("#ContainerForImage").append(Save);

}

$("#sidebar-toggle").click(function (e) {
    e.preventDefault();
    $("#wrapper").toggleClass("toggled");
});

function openModelNewTask() {
    $('#NewModelTask').toggleClass('is-visible');
}
function closeModelNewTask() {
    $('#NewModelTask').toggleClass('is-visible');
}

function openDeleteModel(ID) {
    $('#DeleteModelTask').toggleClass('is-visible');
    $("#deleteElement").val(ID);
}

function closeDeleteModel() {
    $('#DeleteModelTask').toggleClass('is-visible');
    $('#DeleteModel').toggleClass('is-visible');
}

function toggleConfirmModel() {
    console.log("123");
    $('#ConfirmModel').toggleClass('is-visible');
}

function openDropdown() {
    $(".dropdown-custom-menu").slideToggle('display-dropdown');
}


function deleteElementModel(ID, Table, Location, HardDelete = false) {
    $('#DeleteModel').toggleClass('is-visible');
    $("#DeleteID").val(ID);
    $("#DeleteTable").val(Table);
    $("#DeleteLocation").val(Location);
    $("#HardDelete").val(HardDelete);

}

function confirmdeleteModel(Type = "") {
    var ID = $("#DeleteID").val();
    var Table = $("#DeleteTable").val();
    var Location = $("#DeleteLocation").val();
	var HardDelete = $("#HardDelete").val();
    var ADMIN_URL = $("#ADMIN_URL").val();

    if(Type == "work_reports"){
        var Password = $("#Password").val();

        $.post("/application/ajax/admin/checkWorkReportPassword.php", {
            Password: Password,
            ID: ID
        }, function (data, status) {
            console.log(data);
            if (status == "success") {
                if(data == "false"){
                    $("#ErrorPassword").slideDown();
                    $("#Password").addClass("required");
                    setTimeout(function(){
                        $("#ErrorPassword").slideUp();
                        $("#Password").removeClass("required");
                    }, 2000);

                }else if(data == "true"){
                    $.post("/application/ajax/admin/deleteElement.php", {
                        ID: ID,
                        Table: Table,
                        HardDelete: HardDelete
                    }, function (data, status) {
                        if (status == "success") {
                            location.reload();
                        }
                    });
                }
            }
        });
    }else{
        $.post("/application/ajax/admin/deleteElement.php", {
            ID: ID,
            Table: Table,
            HardDelete: HardDelete
        }, function (data, status) {
            if (status == "success") {
                if (Location == "") {
                    location.reload();
                } else {

                    // EMPLOYEES INDEX
                    if(Location == "employees"){
                        location.href = ADMIN_URL + "/users/employees";

                        // LOCATION INDEX
                    } else if(Location == "locations"){
                        location.href = ADMIN_URL + "/codelists/locations";

                        // EMPLOYEES ROLES INDEX
                    } else if(Location == "employee-roles"){
                        location.href = ADMIN_URL + "/codelists/employee-roles";

                        // FACILITY INDEX
                    } else if(Location == "facility"){
                        location.href = ADMIN_URL + "/codelists/facility";
                        // FONDS INDEX
                    }else if(Location == "fonds"){
                        location.href = ADMIN_URL + "/codelists/fonds";

                    } else if(Location == "codes_equipment"){
                        location.href = ADMIN_URL + "/codelists/equipments";

                    } else if(Location == "codelists/view-location"){
                        location.reload();

                    } else if(Location == "codes_knowledge"){
                        location.href = ADMIN_URL + "/codelists/knowledges";

                        // USER EDIT
                    } else if(Location.includes("users/view")){
                        location.href = ADMIN_URL + Location;

                        // OTHER / DEFAULT
                    } else {
                        location.href = ADMIN_URL + "/" + Location + "/index";
                    }
                }
            }
        });
    }

}

function deleteWorkReportModel(ID, Table, Location, HardDelete = false, Type = 'work_reports') {
    $('#DeleteWorkReportModel').toggleClass('is-visible');
    $("#DeleteID").val(ID);
    $("#DeleteTable").val(Table);
    $("#DeleteLocation").val(Location);
    $("#HardDelete").val(HardDelete);

}

function addNewCodes(Table) {
    var Title = $("#Title").val();
    // console.log(Title);

    $.post("/application/ajax/admin/addNewCodes.php", {
        Title: Title,
        Table: Table
    }, function (data, status) {
        // console.log(data);
        if (status == "success") {
            location.href = data;
        }
    });
}

function addNewLocationSchedule(Table, UUID) {
    var Title = $("#InsertTitle").val();
    var Start = $("#Start").val();
    var End = $("#End").val();
    var Orientation = $('input[name="Orientation"]:checked').val();
    // console.log(Orientation);

    $.post("/application/ajax/admin/addNewLocationSchedule.php", {
        Title: Title,
        Start: Start,
        End: End,
        Table: Table,
        UUID: UUID,
        Orientation: Orientation
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });

}

function openEditLocationSchedule(UUID) {

    $.post("/application/ajax/admin/openLocationScheduleModal.php", {
        UUID: UUID
    }, function (data, status) {
        if (status == "success") {
            // $("#EditModelTask").html(data);
            d = JSON.parse(data);
            $("#EditTitle").val(d.Title);
            $("#EditStart").val(d.Start);
            $("#EditEnd").val(d.End);
            if(d.Orientation == "1"){
                // Set the checked state of the radio button with value "1"
                $('#EditOrientation1').prop('checked', true);
            }else{
            // Set the checked state of the radio button with value "0"
                $('#EditOrientation0').prop('checked', true);
            }

            //add onclick function to button
            $("#EditButton").attr("onclick", "editLocationSchedule('locations_schedule', '" + d.UUID + "')");
            $("#EditModelTask").toggleClass("is-visible");
        }
    });
}

function toogleEditModel() {
    $('#EditModelTask').toggleClass('is-visible');
}

function editLocationSchedule(Table, UUID) {
    var Title = $("#EditTitle").val();
    var Start = $("#EditStart").val();
    var End = $("#EditEnd").val();
    var Orientation = $('input[name="EditOrientation"]:checked').val();

    $.post("/application/ajax/admin/editLocationSchedule.php", {
        Title: Title,
        Start: Start,
        End: End,
        Table: Table,
        UUID: UUID,
        Orientation: Orientation
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}


/*
function addNewCategory() {
    var Title = $("#Title").val();
    var Categories = $("#Categories").val();

    $.post("/application/ajax/admin/addNewCategory.php", {
        Title: Title,
        Categories: Categories
    }, function (data, status) {
        if (status == "success") {
            location.reload();
            //alert(data);
        }
    });
}
*/

/*
function addNewSubcategory() {
    var Title = $("#Title").val();
    var Brands = $("#Brands").val();

    $.post("/application/ajax/admin/addNewSubcategory.php", {
        Title: Title,
        Brands: Brands
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}
*/

/*
function addNewEmployees() {
    var Firstname = $("#Firstname").val();
    var Lastname = $("#Lastname").val();
    var Post = $("#Post").val();
    var Email = $("#Email").val();
    var Phone = $("#Phone").val();
    var ProfessionID = $("#ProfessionID").val();
    var EMSO = $("#EMSO").val();
    var TAXNumber = $("#TAXNumber").val();
    var Education = $("#Education").val();
    var Role = $("#Role").val();

    $.post("/application/ajax/employees/addNewEmployees.php", {
        Firstname: Firstname,
        Lastname: Lastname,
        Post: Post,
        Email: Email,
        Phone: Phone,
        ProfessionID: ProfessionID,
        EMSO: EMSO,
        TAXNumber: TAXNumber,
        Education: Education,
        Role: Role
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}
*/

//function showEmployeesEquipment() {
//    var EmployedID = $("#EmployedID").val();
//
//    $.post("/application/ajax/employees/showEmployeesEquipment.php", {
//        ID: EmployedID
//    }, function (data, status) {
//        if (status == "success") {
//            $("#employeesEquipmentContainer").html(data);
//        }
//    });
//}

function openModelEditTask(ID) {
    $('#NewModelTask_' + ID).toggleClass('is-visible');
}

function openModal(ID, event) {
    event.preventDefault();
    $('#' + ID).toggleClass('is-visible');
}

function addNewProduct() {
    var Title = $("#Title").val();
    var Code = $("#Code").val();
    var ProductNumber = $("#ProductNumber").val();
    var EANCode = $("#EANCode").val();
    var SellingPrice = $("#SellingPrice").val();
    var ADMIN_URL = $("#ADMIN_URL").val();

    $.post("/application/ajax/admin/addNewProduct.php", {
        Title: Title,
        Code: Code,
        ProductNumber: ProductNumber,
        EANCode: EANCode,
        SellingPrice: SellingPrice
    }, function (data, status) {
        if (status == "success") {
            location.href = data;
        }
    });
}


function calculateTotalPriceD() {
    var TotalPrice = parseFloat($("#TotalPrice").val());
    var SellingPrice = parseFloat($("#SellingPrice").val());
    var Discount = parseFloat($("#Discount").val());

    if (Discount != 0) {
        TotalPrice = SellingPrice - ((TotalPrice * Discount) / 100);
    } else {
        TotalPrice = SellingPrice;
    }

    TotalPrice = TotalPrice.toFixed(2);

    $("#TotalPrice").val(TotalPrice);
}

function calculateTotalPrice() {
    var TotalPrice = parseFloat($("#SellingPrice").val());
    var Discount = parseFloat($("#Discount").val());

    TotalPrice = TotalPrice - ((TotalPrice * Discount) / 100);

    TotalPrice = TotalPrice.toFixed(2);

    $("#TotalPrice").val(TotalPrice);
}


function calculateDiscount() {
    var SellingPrice = parseFloat($("#SellingPrice").val());
    var TotalPrice = parseFloat($("#TotalPrice").val());
    var Discount = 0;

    Discount = (1 - (TotalPrice / SellingPrice)) * 100;

    Discount = Discount.toFixed(2);

    $("#Discount").val(Discount);
}


function addShippingType() {
    var Title = $("#Title").val();
    var Price = $("#Price").val();
    var Time = $("#Time").val();

    $.post("/application/ajax/admin/addShippingType.php", {
        Title: Title,
        Price: Price,
        Time: Time
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}

function selectSubcategories(){
    
    var Subcategories = $("#Subcategories").val();
    $.post("/application/ajax/admin/selectSubcategories.php", {
        Subcategories: Subcategories
    }, function (data, status) {
        if (status == "success") {
            $("#BrandsSelect").html(data);
        }
    });
    
}



function addNewBlog(){
    var Title = $("#Title").val();
    
    $.post("/application/ajax/admin/addNewBlog.php", {
        Title: Title,
    }, function (data, status) {
        if (status == "success") {
            location.href = data;
        }
    });
}


function addNewTexts(LastID){
    var Title = $("#Title").val();
    var ADMIN_URL = $("#ADMIN_URL").val();
    
    $.post("/application/ajax/admin/addNewTexts.php", {
        Title: Title,
    }, function (data, status) {
        if (status == "success") {
            location.href = ADMIN_URL + "/texts/view/" + LastID;
        }
    });
}


function addNewAdmin() {
    var Firstname = $("#Admin_Firstname").val();
    var Lastname = $("#Admin_Lastname").val();
    var Email = $("#Admin_Email").val();
    var Phone = $("#Admin_Phone").val();
    var Password = $("#Admin_Password").val();
    var RepeatPassword = $("#Admin_RepeatPassword").val();

    if (Password == RepeatPassword) {
        $.post("/application/ajax/admin/addNewAdmin.php", {
            Firstname: Firstname,
            Lastname: Lastname,
            Email: Email,
            Phone: Phone,
            Password: Password
        }, function (data, status) {
            if (status == "success") {
                location.reload();
            }
        });
    }
}

function addNewUser(Location = "users") {

    var Firstname = $("#Firstname").val();
    var Lastname = $("#Lastname").val();
    var CompanyID = $("#CompanyID").val();
    var Role = $("#Role").val();

    //var Status0;
    var Status1;
    var Status2;
    var Status3;
    var Status4;

//	if (Email == "") {
//        $("#Email").addClass("missingData");
//        Status0 = 0;
//    } else {
//        $("#Email").removeClass("missingData");
//        Status0 = 1;
//    }

    if (Firstname == "") {
        $("#Firstname").addClass("missingData");
        Status1 = 0;
    } else {
        $("#Firstname").removeClass("missingData");
        Status1 = 1;
    }

    if (Lastname == "") {
        $("#Lastname").addClass("missingData");
        Status2 = 0;
    } else {
        $("#Lastname").removeClass("missingData");
        Status2 = 1;
    }

    if (Role == "0") {
        $("#select2-Role-container").addClass("missingData");
        Status3 = 0;
    } else {
        $("#select2-Role-container").removeClass("missingData");
        Status3 = 1;
    }

    if (CompanyID == "0") {
        $("#select2-CompanyID-container").addClass("missingData");
        Status4 = 0;
    } else {
        $("#select2-CompanyID-container").removeClass("missingData");
        Status4 = 1;
    }

    if(Status1 == 1 && Status2 == 1 && Status3 == 1 && Status4 == 1) {
		
        $.post("/application/ajax/admin/addNewUser.php", {
            Firstname: Firstname,
            Lastname: Lastname,
            //Email: Email,
            CompanyID: CompanyID,
            Role: Role
        }, function (data, status) {
            if (status == "success") {
				
                if(Location == "employees"){
                    location.href = BASE_URL + "/admin/users/employees";
                } else {
                    location.href = BASE_URL + "/" + Location + "/" + data;
                }
				
            }
        });
    }

}

function addNewCompany() {

    var Name = $("#Name").val();

    var Status1;

    if (Name == "") {
        $("#Name").addClass("missingData");
        Status1 = 0;
    } else {
        $("#Name").removeClass("missingData");
        Status1 = 1;
    }

    if(Status1 == 1) {
		
        $.post("/application/ajax/admin/addNewCompany.php", {
            Name: Name,
        }, function (data, status) {
            if (status == "success") {
                location.href = BASE_URL + "/admin/companies/index";
            }
        });
    }

}

function addNewNotification () {
    $.post("/application/ajax/admin/addNewNotification.php", {
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            // console.log(BASE_URL + "/admin/notifications/view/" + data);
            location.href = BASE_URL + "/admin/notifications/view/" + data;
        }
    });
}

function addNewLocation(Location) {

    var Title = $("#title").val();
    var LocationDB = $("#location").val();
    var Lat = $("#lat").val();
    var Lng = $("#lng").val();
    var Customer = $("#customer").val();


    //if (Status1 == 1 && Status2 == 1 && Status3 == 1) {
        $.post("/application/ajax/admin/addNewLocation.php", {
            Title: Title,
            Location: LocationDB,
            Lat: Lat,
            Lng: Lng,
            Customer: Customer
        }, function (data, status) {
            if (status == "success") {
				
                if(Location == "locations"){
                    location.href = BASE_URL + "/admin/codelists/locations";
                } else {
                    location.href = BASE_URL + "/" + Location + "/" + data;
                }
				
            }
        });
    //}

}

function addNewFond(Location) {

    var Year = $("#Year").val();
    var Month = $("#Month").val();
    var WorkingMonthHours = $("#WorkingMonthHours").val();
    var HolidayMonthHours = $("#HolidayMonthHours").val();

    //if (Status1 == 1 && Status2 == 1 && Status3 == 1) {
        $.post("/application/ajax/admin/addNewFond.php", {
            Year: Year,
            Month: Month,
            WorkingMonthHours: WorkingMonthHours,
            // HolidayMonthHours: HolidayMonthHours
        }, function (data, status) {
            if (status == "success") {
				if(Location == "fonds"){
					location.href = BASE_URL + "/admin/codelists/fonds";
				} else {
					location.href = BASE_URL + "/" + Location + "/" + data;
				}
				
            }
        });
    //}

}

function showUsersEvents(UUID){

    $.post("/application/ajax/admin/showUsersEvents.php", {
        UUID: UUID
    }, function (data, status) {
        if (status == "success") {
            $("#UsersEvents").html(data);
        }
    });
}

function addNewUserEvent(UserUUID) {

    var Event = $("#Event").val();
    var Start = $("#Start").val();
    var End = $("#End").val();
    var Hours = $("#Hours").val();
    //if (Status1 == 1 && Status2 == 1 && Status3 == 1) {
        $.post("/application/ajax/admin/addNewUserEvent.php", {
            UserUUID: UserUUID,
            Event: Event,
            Start: Start,
            End: End,
            Hours: Hours
        }, function (data, status) {
            if (status == "success") {
                // console.log(data);
                // console.log(data);
                let n = JSON.parse(data);
                let UUID = n.UUID;
				showUsersEvents(UUID);
                // showUsersEvents(data);
            }
        });
    //}

}

function showUserOvertimePayouts(UUID){

    $.post("/application/ajax/admin/showUserOvertimePayouts.php", {
        UUID: UUID
    }, function (data, status) {
        if (status == "success") {
            $("#UserOvertimePayouts").html(data);
        }
    });
}

function showUserVacationPayouts(UUID){

    $.post("/application/ajax/admin/showUserVacationPayouts.php", {
        UUID: UUID
    }, function (data, status) {
        if (status == "success") {
            $("#UserVacationPayouts").html(data);
        }
    });
}

function showUserStimulationPayouts(UUID){

    $.post("/application/ajax/admin/showUserStimulationPayouts.php", {
        UUID: UUID
    }, function (data, status) {
        if (status == "success") {
            $("#UserStimulationPayouts").html(data);
        }
    });
}

function addNewUserOvertimePayout(UserUUID) {

    let Hours = $("#OvertimePayoutHours").val();
    let YearMonth = $("#OvertimePayoutYearMonth").val();

    //If hours is not bigger than 0 alert error
    if(Hours <= 0){
        $("#OvertimeError").text("Vnesite število ur večje od 0!").slideDown();
        $("#OvertimePayoutHours").addClass("required");
        //settimeout to remove error message
        setTimeout(function(){
            $("#OvertimeError").slideUp();
            $("#OvertimePayoutHours").removeClass("required");
        },2500);
    }
    if(YearMonth == null){
        $("#OvertimeError").text("Izberite mesec in leto!").slideDown();
        $("#OvertimePayoutYearMonth").addClass("required");
        setTimeout(function(){
            $("#OvertimeError").slideUp();
            $("#OvertimePayoutHours").removeClass("required");
        },2500);
    }
    
    if (Hours > 0 && YearMonth != null) {
        $.post(BASE_URL + "/application/ajax/admin/addNewUserOvertimePayout.php", {
            UserUUID: UserUUID,
            Hours: Hours,
            YearMonth: YearMonth
        }, function (data, status) {
            if (status == "success") {
                if(data == "exists"){
                    $("#OvertimeError").text("Za ta mesec in leto že obstaja izplačilo nadur!").slideDown();
                    setTimeout(function(){
                        $("#OvertimeError").slideUp();
                    },2500);
                }else{
                    showUserOvertimePayouts(data);
                }
            }
        });
    }

}

function addNewUserVacationPayout(UserUUID) {

    let Days = $("#VacationPayoutHours").val();
    let YearMonth = $("#VacationPayoutYearMonth").val();

    //If hours is not bigger than 0 alert error
    if(Days <= 0){
        $("#VacationError").text("Vnesite število dni večje od 0!").slideDown();
        $("#VacationPayoutHours").addClass("required");
        //settimeout to remove error message
        setTimeout(function(){
            $("#VacationError").slideUp();
            $("#VacationPayoutHours").removeClass("required");
        },2500);
    }

    if(YearMonth == null){
        $("#VacationError").text("Izberite mesec in leto!").slideDown();
        $("#VacationPayoutYearMonth").addClass("required");
        setTimeout(function(){
            $("#VacationError").slideUp();
            $("#VacationPayoutHours").removeClass("required");
        },2500);
    }

    if (Days > 0 && YearMonth != null) {
        $.post(BASE_URL + "/application/ajax/admin/addNewUserVacationPayout.php", {
            UserUUID: UserUUID,
            Days: Days,
            YearMonth: YearMonth
        }, function (data, status) {
            if (status == "success") {
                if(data == "exists"){
                    $("#VacationError").text("Za ta mesec in leto že obstaja izplačilo nadur!").slideDown();
                    setTimeout(function(){
                        $("#VacationError").slideUp();
                    },2500);
                }else{
                    showUserVacationPayouts(data);
                }
            }
        });
    }

}

function addNewUserStimulationPayout(UserUUID) {

    let Price = $("#StimulationPayoutHours").val();
    let YearMonth = $("#StimulationPayoutYearMonth").val();

    //If hours is not bigger than 0 alert error
    if(Price <= 0){
        $("#StimulationError").text("Vnesite znesek večji od 0!").slideDown();
        $("#StimulationPayoutHours").addClass("required");
        //settimeout to remove error message
        setTimeout(function(){
            $("#StimulationError").slideUp();
            $("#StimulationPayoutHours").removeClass("required");
        },2500);
    }
    if(YearMonth == null){
        $("#StimulationError").text("Izberite mesec in leto!").slideDown();
        $("#StimulationPayoutYearMonth").addClass("required");
        setTimeout(function(){
            $("#StimulationError").slideUp();
            $("#StimulationPayoutHours").removeClass("required");
        },2500);
    }

    if (Price > 0 && YearMonth != null) {
        console.log({Price, YearMonth, UserUUID})
        $.post(BASE_URL + "/application/ajax/admin/addNewUserStimulationPayout.php", {
            UserUUID: UserUUID,
            Price: Price,
            YearMonth: YearMonth
        }, function (data, status) {
            if (status == "success") {
                if(data == "exists"){
                    $("#StimulationError").text("Za ta mesec in leto že obstaja izplačilo nadur!").slideDown();
                    setTimeout(function(){
                        $("#StimulationError").slideUp();
                    },2500);
                }else{
                    showUserStimulationPayouts(data);
                }
            }
        });
    }

}



function addNewUserEventPlaner(Type = "schedules") {

    var Event = $("#Event").val();
    var Start = $("#TimestampStart").val();
    var End = $("#TimestampEnd").val();
    var Hours = $("#Hours").val();
    var UserUUID = $("#AddModalUserUUID2").val();

    $.post("/application/ajax/admin/addNewUserEvent.php", {
        UserUUID: UserUUID,
        Event: Event,
        Start: Start,
        End: End,
        Hours: Hours,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            // location.reload();
            // console.log(data);
            let n = JSON.parse(data);
            let ID = n.ID;
            let url = new URL(window.location.href);

            if(ID != "0"){
                url.searchParams.set('userID', ID);
            }
            //redirect to new url
            RedirectUrl = url.toString();
            //delete the last # if exists
            RedirectUrl = RedirectUrl.replace("#", "");
            window.location.href = RedirectUrl;
        }
    });
}

function showUsersHours(EmployeeID){

    $.post("/application/ajax/admin/showUsersHours.php", {
        EmployeeID: EmployeeID
    }, function (data, status) {
        if (status == "success") {
            $("#UsersHours").html(data);
        }
    });
}

function addNewUserHours(EmployeeID) {

    var Start = $("#Start").val();
    var Minutes = $("#Minutes").val();

	console.log(Minutes);

    //if (Status1 == 1 && Status2 == 1 && Status3 == 1) {
        $.post("/application/ajax/admin/addNewUserHours.php", {
			EmployeeID: EmployeeID,
            Start: Start,
            Minutes: Minutes
        }, function (data, status) {
            if (status == "success") {
				
				showUsersHours(EmployeeID);
				
            }
        });
    //}

}

function addNewEmployeeRole() {
    
    var BASE_URL = $("#BASE_URL").val();
	
    var Title = $("#Title").val();

	$.post(BASE_URL + "/application/ajax/admin/addNewEmployeeRole.php", {
		Title: Title
	}, function (data, status) {
        // console.log(data);
		if (status == "success") {
            location.href = BASE_URL + "/admin/codelists/employee-roles";
		}
	});
}


function addNewSignatureRole() {

    var BASE_URL = $("#BASE_URL").val();

    var Title = $("#Title").val();

    $.post(BASE_URL + "/application/ajax/admin/addNewSignatureRole.php", {
        Title: Title
    }, function (data, status) {
        // console.log(data);
        if (status == "success") {
            location.href = BASE_URL + "/admin/codelists/signature-roles";
        }
    });
}
function addNewFacility() {

    var BASE_URL = $("#BASE_URL").val();

    var Title = $("#Title").val();

    $.post(BASE_URL + "/application/ajax/admin/addNewFacility.php", {
        Title: Title
    }, function (data, status) {
        // console.log(data);
        if (status == "success") {
            location.href = BASE_URL + "/admin/codelists/facility";
        }
    });
}

function downloadFile(DocumentUUID, Type = "documents") {

	//	var DocumentsUID = $("#DocumentDownloadUID").val();
	//  var ImageID = $("#DocumentDownloadImageID").val();
	//  var Location = $("#DocumentDownloadLocation").val();

	var BASE_URL = $("#BASE_URL").val();

    $.post(BASE_URL + "/application/ajax/admin/downloadFile.php", {
        DocumentUUID: DocumentUUID,
		Type: Type
    }, function (data, status) {
		
        if (status == "success") {
            //$('#NewModalDownloadFile').toggleClass('is-visible');
            //window.location.href = data;
		
	
			// DOWNLOAD FILE //
			var element = document.createElement('a');
			element.setAttribute('href', data);
			element.setAttribute('download', data.split("/").pop(-1));

			element.style.display = 'none';
			document.body.appendChild(element);

			element.click();

			document.body.removeChild(element);
        }
		
    });
}


//function showImagesDetails(){
//    var ID = $('#NewID').val();
//    var Table = $("#TableName").val();
//    
//    $.post("/application/ajax/admin/showImagesDetails.php", {
//        ID: ID,
//        Table: Table
//    }, function (data, status) {
//        if (status == "success") {
//            $("#showImagesDetailsContainer").html(data);
//        }
//    });
//}

function addNewContractor(){
    var Firstname = $("#Firstname").val();
    var Lastname = $("#Lastname").val();
    
    $.post("/application/ajax/admin/addNewContractor.php", {
        Firstname: Firstname,
        Lastname: Lastname
    }, function (data, status) {
        if (status == "success") {
            location.href = data;
        }
    });
}

function addNewFaq(){
    var Title = $("#Title").val();
    
    $.post("/application/ajax/admin/addNewFaq.php", {
        Title: Title,
    }, function (data, status) {
        if (status == "success") {
            location.href = data;
        }
    });
}

function toggleNewModel() {
    $('#NewModelTask').toggleClass('is-visible');
}

function sendAccess(UUID) {
	
	// console.log("sendAccess");
	
//    $("#loadingContentSendSuccess").slideDown();
    $.post(BASE_URL + "/application/ajax/admin/sendAccess.php", {
        UUID: UUID
    }, function (data, status) {
        if (status == "success") {
			location.reload();
            // console.log(data);
        }
    });

}

// Andrej funkcije

function deleteElement(ID, Title, Location, Table, SoftDelete = false) {
    $('#DeleteModel').toggleClass('is-visible');
	
//    $("#ServiceDeleteID").val(ID);
//    $("#deleteServiceTitle").text(Title);
//    $("#ServiceDeleteLocation").val(Location);
//    $("#ServiceDeleteTable").val(Table);
//    $("#ServiceDeleteSoft").val(SoftDelete);
	
	$("#DeleteID").val(ID);
    //$("#deleteServiceTitle").text(Title);
    $("#DeleteLocation").val(Location);
    $("#DeleteTable").val(Table);
    //$("#ServiceDeleteSoft").val(SoftDelete);
	$("#HardDelete").val(SoftDelete);
	
/*    if (SoftDelete == "true") {
        $("#deleteServiceType").html("arhiv");
        $("#deleteServiceBtn").html("ARHIVIRAJ");
    } else {
        $("#deleteServiceType").html("izbris");
        $("#deleteServiceBtn").html("IZBRIŠI");
    }*/

}

function addNewTip(Location) {
    $('.alert:not(.hide)').addClass('hide');
    $.post(BASE_URL + "/application/ajax/admin/addNewTip.php", $('#NewTipForm').serialize(), function (data, status) {
        if (status == 'success') {
            if (data.status == 'success') {
                location.href = BASE_URL + "/" + Location + "/" + data.id;
            } else {
                Object.keys(data.error).forEach(function (key) {
                    var el = $(".alert[data-field='" + key + "']");
                    el.removeClass('hide');
                    el.html(data.error[key].message);
                });
            }
        }
    });
}

function calculateTotalHours(HourWorking, HourOut, UUIDWorking, UUIDOut){
    $.post(BASE_URL + "/application/ajax/admin/calculateTotalHours.php", {
        HourWorking: HourWorking,
        HourOut: HourOut,
        UUIDWorking: UUIDWorking,
        UUIDOut: UUIDOut
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            $("#TotalHours_" + UUIDWorking).html(data);
        }
    });
}

function changeHour(UUIDWorking, UUIDOut, Type){
        var HourWorking = $("#Hour_" + UUIDWorking).val();
        var HourOut = $("#Hour_" + UUIDOut).val();

    $.post(BASE_URL + "/application/ajax/admin/updateHours.php", {
        HourWorking: HourWorking,
        HourOut: HourOut,
        UUIDOut: UUIDOut,
        UUIDWorking: UUIDWorking,
        Type: Type
    }, function (data, status) {
        // console.log(data);
        if (status == "success") {
            calculateTotalHours(HourWorking, HourOut, UUIDWorking, UUIDOut);
        }
    });
}

function addBreakByHandStatus(UUID, Type){

    $.post(BASE_URL + "/application/ajax/admin/addBreakByHand.php", {
        UUID: UUID,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            $(".pauseWrapper_" + UUID).html(data);
        }
    });

}

function addNewHoursByHand(UUID) {
    var DateStart = $("#DateStart").val();
    var DateEnd = $("#DateEnd").val();
    var StartHour = $("#Start").val();
    var EndHour = $("#End").val();
    var AddByHandBreak = $("input[name='AddByHandBreak']:checked").val();
    var Location = $("#Location").val();
    var DateCheck = 0;
// Split the date and time components
    var startDateComponents = DateStart.split('.');
    var endDateComponents = DateEnd.split('.');
    var startTimeComponents = StartHour.split(':');
    var endTimeComponents = EndHour.split(':');

// Create a new Date object for the start date and time
    var startDate = new Date(startDateComponents[2], startDateComponents[1] - 1, startDateComponents[0], startTimeComponents[0], startTimeComponents[1]);

// Create a new Date object for the end date and time
    var endDate = new Date(endDateComponents[2], endDateComponents[1] - 1, endDateComponents[0], endTimeComponents[0], endTimeComponents[1]);

    // console.log(startDate);
    // console.log(endDate);

// Compare the dates
    if (startDate < endDate) {
        DateCheck = 0;
    } else if (startDate > endDate) {
        DateCheck = 1;
        var Error = "Datum začetka ne more biti večji od datuma konca!";
    } else {
        DateCheck = 2;
        var Error = "Datum začetka ne more biti enak datumu konca!";
    }

    if (DateCheck == 0) {
        $("#Error").slideUp();
        $.post(BASE_URL + "/application/ajax/admin/addNewHoursByHand.php", {
            DateStart: DateStart,
            DateEnd: DateEnd,
            StartHour: StartHour,
            EndHour: EndHour,
            AddByHandBreak: AddByHandBreak,
            Location: Location,
            UUID: UUID
        }, function (data, status) {
            if (status == "success") {
                // console.log(data);
                location.reload();
            }
        });
    } else {
        $("#Error").text(Error);
        $("#Error").slideDown();
    }
}

function changeHourSession(Type) {

    var Month = $("#Month").val();
    var Year = $("#Year").val();

    $.post(BASE_URL + "/application/ajax/admin/changeHourSession.php", {
        Month: Month,
        Year: Year,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}

function formatTimestamp(timestamp) {
    var date = new Date(timestamp);

    // Convert to ISO string without timezone adjustments
    var isoStringWithoutTimezone = date.toISOString().slice(0, 19).replace("T", " ");

    // Format the string in "dd.mm.yyyy hh:mm" format
    var formattedDate = isoStringWithoutTimezone.replace(/^(\d{4})-(\d{2})-(\d{2}) (\d{2}:\d{2}).*$/, '$3.$2.$1 $4');

    return formattedDate;
}


//function changeExtraWorkNote() when called it dropdown the #ExtraWorkNote or hides it but hides $('#ExtraWorkNote row').slideToggle();
function changeExtraWorkNote(){
    $('#ExtraWorkNote .row:first').slideToggle();
}


function openEmployeeShiftModal(UserID, LocationID, UUID, Location, Type="schedules"){

    $.post(BASE_URL + "/application/ajax/admin/changeEmployeeShiftModal.php", {
        UserID: UserID,
        LocationID: LocationID,
        UUID: UUID,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            let n = JSON.parse(data);
            let Shifts = n.Shifts;
            let Checkbox = n.Checkbox;
            let TimetrackLog = n.TimetrackLog;
            let StartDateRangePicker = n.StartDateRangePicker;
            let EndDateRangePicker = n.EndDateRangePicker;
            let Switcher = n.Switcher;
            let Orientation = n.Orientation;
            let ExtraWorkNote = n.ExtraWorkNote;
            let Log = n.Log;
            let PublicEvent = n.PublicEvent;
            let Absence = n.Absence;
            let Note = n.Note;

            $("#LocationShifts").html(Shifts);
            $("#SwitchContainer").html(Checkbox);
            $("#TimeTrackLog").html(TimetrackLog);
            $("#Start").html(StartDateRangePicker);
            $("#End").html(EndDateRangePicker);
            $("#Switcher").html(Switcher);
            $("#Orientation").html(Orientation);
            $("#ExtraWorkNote").html(ExtraWorkNote);
            $("#Log").html(Log);
            $("#PublicEvent").html(PublicEvent);
            $("#Absence").html(Absence);
            $("#Note").html(Note);
            $("#UserID").val(UserID);
            $("#ScheduleUUID").val(UUID);
            $("#ModalLocationTitle").text(Location);
            $('#ChangeEmployeeShift').toggleClass('is-visible');
            $('body').toggleClass('body-overflow');


            // Initialize DateRangePicker for the start date
            $('#StartDateRangePicker').daterangepicker({
                autoUpdateInput: true,
                singleDatePicker: true,
                timePicker: true, // Enable time picker
                timePicker24Hour: true, // Use 24-hour format for time
                "locale": {
                    "format": "DD.MM.YYYY HH:mm", // Date and time format
                    "daysOfWeek": [
                        "Ned",
                        "Pon",
                        "Tor",
                        "Sre",
                        "Čet",
                        "Pet",
                        "Sob"
                    ],
                    "firstDay": 1,
                    "applyLabel": "Potrdi", // Change the Apply button text
                    "cancelLabel": "Prekliči" // Change the Cancel button text
                },
            }, function (chosen_date) {
                $('#StartDateRangePicker').val(chosen_date.format('DD.MM.YYYY HH:mm')); // Update input value
            });

            $('#EndDateRangePicker').daterangepicker({
                autoUpdateInput: true,
                singleDatePicker: true,
                timePicker: true, // Enable time picker
                timePicker24Hour: true, // Use 24-hour format for time
                "locale": {
                    "format": "DD.MM.YYYY HH:mm",
                    "daysOfWeek": [
                        "Ned",
                        "Pon",
                        "Tor",
                        "Sre",
                        "Čet",
                        "Pet",
                        "Sob"
                    ],
                    "firstDay": 1,
                    "applyLabel": "Potrdi", // Change the Apply button text
                    "cancelLabel": "Prekliči" // Change the Cancel button text
                },
            }, function (chosen_date) {
                $('#EndDateRangePicker').val(chosen_date.format('DD.MM.YYYY HH:mm')); // Update input value
            });

            // Hide excess logs initially
            var logs = document.querySelectorAll('#Logs .log');
            logs.forEach(function(log, index) {
            log.style.display = index < 5 ? 'block' : 'none';
            });

            // Add event listener for the toggle button
            document.getElementById('toggleLogsButton').addEventListener('click', function() {
            var button = document.getElementById('toggleLogsButton');
            var isShowingAll = button.getAttribute('data-showing-all') === 'true';

            logs.forEach(function(log, index) {
            log.style.display = isShowingAll ? (index < 5 ? 'block' : 'none') : 'block';
            });

            button.textContent = isShowingAll ? '+ Prikaži vse' : '- Skrij';
            button.setAttribute('data-showing-all', !isShowingAll);
            });
        }
    });
}

function deleteEmployeeShift(Type = "schedules") {
    // var UserID = $("#UserID").val();
    var ScheduleUUID = $("#ScheduleUUID").val();
    // var LocationScheduleID = $("#LocationShifts").val();

    $.post(BASE_URL + "/application/ajax/admin/deleteEmployeeShift.php", {
        // UserID: UserID,
        ScheduleUUID: ScheduleUUID,
        Type: Type
        // LocationScheduleID: LocationScheduleID
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            let url = new URL(window.location.href);
            if (data != "") {
                url.searchParams.set('userID', data);
            }
            // redirect to new url
            RedirectUrl = url.toString();
            // //delete the last # if exists
            RedirectUrl = RedirectUrl.replace("#", "");
            window.location.href = RedirectUrl;
        }
    });
}

function openEmployeeSpecialEventModal(UUID){

    $("#SpecialEventScheduleUUID").val(UUID);
    $('#ChangeEmployeeSpecialEvent').toggleClass('is-visible');
    $('body').toggleClass('body-overflow');
}

function openExportPdfs(){
    $('#ExportPDFsModal').toggleClass('is-visible');
}

function exportPDF(Type = "schedules"){
    //get value of selected option
    let SelectedOption = $("#ExportPDFsSelect").val();
    // let CurrentPlanerDate = $("#CurrentPlanerDate").val();
    let SelectedLocationID = $("#SelectedLocationID").val();

    // console.log(CurrentPlanerDate);

    if(SelectedOption == "1"){
        printSchedule(SelectedLocationID, Type);
        setTimeout(function(){  $('#ExportPDFsModal').toggleClass('is-visible'); }, 500);
    }else if(SelectedOption == "2"){
        printScheduleNoNames(SelectedLocationID, Type);
        setTimeout(function(){  $('#ExportPDFsModal').toggleClass('is-visible'); }, 500);
    }

}
function deleteSpecialEvent(Type = "schedules") {
    let UUID = $("#SpecialEventScheduleUUID").val();

    $.post(BASE_URL + "/application/ajax/admin/deleteEmployeeSpecialEvent.php", {
        UUID: UUID,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            // location.reload();

            let url = new URL(window.location.href);
            if(data != ""){
                url.searchParams.set('userID', data);
            }
            //redirect to new url
            RedirectUrl = url.toString();
            //delete the last # if exists
            RedirectUrl = RedirectUrl.replace("#", "");
            window.location.href = RedirectUrl;
        }
    });
}

function openAddShiftModal(LocationID, UserID, Start, LocationTitle) {
    $.post(BASE_URL + "/application/ajax/admin/openAddShiftModal.php", {
        UserID: UserID,
        LocationID: LocationID,
    }, function (data, status) {
        if (status == "success") {
            $("#AddModalUserID").val(UserID);
            $("#AddModalLocationID").val(LocationID);
            $("#AddModalStart").val(Start);
            $("#AddModalLocationShifts").html(data);
            $("#AddModalLocationTitle").text(LocationTitle);
            $("#AddEmployeeShift").toggleClass("is-visible");
        }
    });
}

function openAddShiftModal2(LocationID, UserID, Start, LocationTitle, UserUUID, UserName, Type = "schedules") {
    let StartDate = Start._d;
    let ActiveTabID = $('.modal-tab .tab.active').attr('id');
    $.post(BASE_URL + "/application/ajax/admin/openAddShiftModal2.php", {
        UserID: UserID,
        LocationID: LocationID,
        StartDate: StartDate,
        ActiveTabID: ActiveTabID,
        Type: Type,
    }, function (data, status) {
        if (status == "success") {
            $("#AddShiftModalContent").html(data);
            $("#AddModalUserID2").val(UserID);
            $("#AddModalUserUUID2").val(UserUUID);
            $("#AddModalLocationID2").val(LocationID);
            $("#AddModalStart2").val(Start);
            // $("#AddModalLocationTitle2").text(LocationTitle + " " + StartDate);
            $("#UserFirstnameLastName").text(UserName);

            if(ActiveTabID == "TabTab2"){
                $("#TabTab2").removeClass("active");
                $("#TabTab1").addClass("active");
            }
            setTimeout(function(){  $("#AddEmployeeShift_2").toggleClass("is-visible"); }, 50);
        }
    });
}

function openAddSpecialEventModal(LocationID, UserID, Start, LocationTitle, UserUUID, Type = "schedules") {
    let StartDate = Start._d;
    let ActiveTabID = $('.modal-tab .tab.active').attr('id');

    $.post(BASE_URL + "/application/ajax/admin/openAddLeaveModal.php", {
        UserID: UserID,
        LocationID: LocationID,
        StartDate: StartDate,
        ActiveTabID: ActiveTabID,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            $("#AddShiftModalContent").html(data);
            $("#AddModalUserID2").val(UserID);
            $("#AddModalUserUUID2").val(UserUUID);
            $("#AddModalLocationID2").val(LocationID);
            $("#AddModalStart2").val(Start);
            $("#AddModalLocationTitle2").text(LocationTitle);

            setTimeout(function(){  $("#AddEmployeeLeave").toggleClass("is-visible"); }, 50);
        }
    });
}

function addEmployeeShift(Type = "schedules"){
    let UserID = $("#AddModalUserID").val();
    let LocationID = $("#AddModalLocationID").val();
    let Start = $("#AddModalStart").val();
    let LocationScheduleID = $("#AddModalLocationShifts").val();
    let ExtraWork = $('input[name="ExtraWork"]:checked').val();

    $.post(BASE_URL + "/application/ajax/admin/addEmployeeShift.php", {
        UserID: UserID,
        LocationID: LocationID,
        Start: Start,
        LocationScheduleID: LocationScheduleID,
        ExtraWork: ExtraWork,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            let url = new URL(window.location.href);
            if(data != ""){
                url.searchParams.set('userID', data);
            }
            //redirect to new url
            RedirectUrl = url.toString();
            //delete the last # if exists
            RedirectUrl = RedirectUrl.replace("#", "");
            window.location.href = RedirectUrl;
        }
    });
}

function addEmployeeShift2(Type = "schedules"){
    let UserID = $("#AddModalUserID2").val();
    let LocationID = $("#AddModalLocationID2").val();
    let Start = $("#AddModalStart2").val();
    let LocationScheduleID = $("#AddModalLocationShifts2").val();
    let ExtraWork = $('input[name="ExtraWork"]:checked').val();
    let PublicEvent = $('input[name="PublicEvent"]:checked').val();
    let Orientation = $('input[name="Orientation"]:checked').val();
    let ExtraWorkNote = $("#ExtraWorkNoteInput").val();
    let Note = $("#NoteText").val();

    if(ExtraWork == 0){
        ExtraWorkNote = "";
    }

    $.post(BASE_URL + "/application/ajax/admin/addEmployeeShift.php", {
        UserID: UserID,
        LocationID: LocationID,
        Start: Start,
        LocationScheduleID: LocationScheduleID,
        ExtraWork: ExtraWork,
        Type: Type,
        PublicEvent: PublicEvent,
        Orientation: Orientation,
        ExtraWorkNote: ExtraWorkNote,
        Note: Note
    }, function (data, status) {
        if (status == "success") {
            // location.reload();
            // console.log(data);
            let url = new URL(window.location.href);
            if(data != ""){
                url.searchParams.set('userID', data);
            }
            //redirect to new url
            RedirectUrl = url.toString();
            //delete the last # if exists
            RedirectUrl = RedirectUrl.replace("#", "");
            window.location.href = RedirectUrl;
        }
    });
}

function changeEmployeeShift(Type = "schedules"){
    var UserID = $("#UserID").val();
    var ScheduleUUID = $("#ScheduleUUID").val();
    var LocationScheduleID = $("#LocationShifts").val();
    var ExtraWork = $('input[name="ExtraWork"]:checked').val();
    var PublicEvent = $('input[name="PublicEvent"]:checked').val();
    var Orientation = $('input[name="Orientation"]:checked').val();
    var Absence = $('input[name="Absence"]:checked').val();
    //check if checkbox is checked
    var Completed = $('#SwitchContainer input[name="Completed"]:checked').val();
    if(Completed == undefined){
        Completed = 0;
    }

    var Note = $("#WorkerNote").val();

    var Start = $("#StartDateRangePicker").val();
    var End = $("#EndDateRangePicker").val();

    var ExtraWorkNote = $("#ExtraWorkNoteInput").val();

    $.post(BASE_URL + "/application/ajax/admin/changeEmployeeShift.php", {
        UserID: UserID,
        ScheduleUUID: ScheduleUUID,
        LocationScheduleID: LocationScheduleID,
        Completed: Completed,
        Start: Start,
        End: End,
        ExtraWork: ExtraWork,
        Orientation: Orientation,
        ExtraWorkNote: ExtraWorkNote,
        Type: Type,
        PublicEvent: PublicEvent,
        Absence: Absence,
        Note: Note
    }, function (data, status) {
        if (status == "success") {
            let url = new URL(window.location.href);
            if(data != ""){
                url.searchParams.set('userID', data);
            }
            //redirect to new url
            RedirectUrl = url.toString();
            //delete the last # if exists
            RedirectUrl = RedirectUrl.replace("#", "");
            window.location.href = RedirectUrl;
        }
    });
}

function formatDateToPicker(date) {
    // Split the date and time components
    var dateTimeParts = date.split(' ');
    var dateParts = dateTimeParts[0].split('.');
    var timeParts = dateTimeParts[1].split(':');

    // Create a new Date object using the parts
    var formattedDate = new Date(
        dateParts[2], // Year
        dateParts[1] - 1, // Month (0-based index)
        dateParts[0], // Day
        timeParts[0], // Hours
        timeParts[1] // Minutes
    );

    // Format the date to "dd.mm.yyyy hh:mm"
    var day = ('0' + formattedDate.getDate()).slice(-2);
    var month = ('0' + (formattedDate.getMonth() + 1)).slice(-2);
    var year = formattedDate.getFullYear();
    var hours = ('0' + formattedDate.getHours()).slice(-2);
    var minutes = ('0' + formattedDate.getMinutes()).slice(-2);

    return `${day}.${month}.${year} ${hours}:${minutes}`;
}

function changeStartAndEnd(){
    // Based on LocationShifts update the Start and End date
    var Start = $("#StartDateRangePicker").val();
    var End = $("#EndDateRangePicker").val();

    var LocationScheduleID = $("#LocationShifts").val();

    $.post(BASE_URL + "/application/ajax/admin/getStartAndEndHour.php", {
        LocationScheduleID: LocationScheduleID,
        Start: Start,
        End: End
    }, function (data, status) {
        if (status == "success") {
            let n = JSON.parse(data);
            $("#StartDateRangePicker").val(n.Start);
            $("#EndDateRangePicker").val(n.End);

// Update the date in DateRangePickers
            $('#StartDateRangePicker').data('daterangepicker').setStartDate(n.Start);
            $('#EndDateRangePicker').data('daterangepicker').setStartDate(n.End);

// Trigger the change event in pickers
            $('#StartDateRangePicker').trigger('change');
            $('#EndDateRangePicker').trigger('change');

        }
    });
}

function addNewScheduleUser(LocationUUID){
    let UserID = $("#AddScheduleUserID").val();

    $.post(BASE_URL + "/application/ajax/admin/addNewLocationScheduleUser.php", {
        UserID: UserID,
        LocationUUID: LocationUUID,
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}

function addNewArchiveUser(ArchiveDateUUID, ArchiveLocationID){
    let UserID = $("#AddScheduleUserID").val();

    $.post(BASE_URL + "/application/ajax/admin/addNewLocationArchiveUser.php", {
        UserID: UserID,
        ArchiveDateUUID: ArchiveDateUUID,
        ArchiveLocationID, ArchiveLocationID
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}

function deleteArchiveUser(ArchiveDateUUID, ArchiveLocationID){
    let UserID = $("#DeleteScheduleUserID").val();

    $.post(BASE_URL + "/application/ajax/admin/deleteArchiveUserFromLocation.php", {
        UserID: UserID,
        ArchiveDateUUID: ArchiveDateUUID,
        ArchiveLocationID, ArchiveLocationID
    }, function (data, status) {
        if (status == "success") {
            if(data == "not"){
                $('#DeleteUserModal').toggleClass('is-visible');
                $("#DeleteScheduleUserError").slideDown();
                setTimeout(function(){
                    location.reload();
                }, 4500);
            }
        }
    });
}

function addNewUserLocation(UserUUID){
    let LocationID = $("#AddLocationID").val();

    $.post(BASE_URL + "/application/ajax/admin/addNewUserLocation.php", {
        UserUUID: UserUUID,
        LocationID: LocationID,
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}

function openCopyShiftsModal() {
    let CalendarDate = $('#calendar').fullCalendar('getDate');
    var currentDate = $('#calendar').fullCalendar('getDate');
    var CurrentMonth = currentDate.format('MM YYYY');

    $.post(BASE_URL + "/application/ajax/admin/openCopyShiftsModal.php", {
        CurrentMonth: CurrentMonth
    }, function (data, status) {
        if (status == "success") {
            let n = JSON.parse(data);
            var SelectCopyFrom = n.SelectCopyFrom;
            var SelectCopyTo = n.SelectCopyTo;

            $("#SelectCopyFrom").html(n.SelectCopyFrom);
            $("#SelectCopyTo").html(n.SelectCopyTo);
            $("#CurrentMonthYear").val(CurrentMonth);

            $('#CopyShiftsModal').toggleClass('is-visible');
        }
    });

}

function updateCopyToSelect(){
    let CopyFrom = $("#SelectCopyFrom").val();
    let CurrentMonthYear = $("#CurrentMonthYear").val();
    $.post(BASE_URL + "/application/ajax/admin/updateCopyToSelect.php", {
        CopyFrom: CopyFrom,
        CurrentMonthYear: CurrentMonthYear
    }, function (data, status) {
        if (status == "success") {
            let n = JSON.parse(data);
            $("#SelectCopyTo").html(n.SelectCopyTo);
        }
    });
}

function copyShiftsByCompany(UserID = 0) {

    let SelectCopyFrom = $("#SelectCopyFrom").val();
    let [CopyStartDate, CopyEndDate] = SelectCopyFrom.split('-');
    let CopyTargetDateRange = $("#SelectCopyTo").val();
    let CompanyID = $("#CopyCompanyID").val();
    let LocationID = $("#CopyLocationID").val();
    let Users = $("#CopyModalUsers").val();
    let Locations = $("#CopyModalLocations").val();

    $.post(BASE_URL + "/application/ajax/admin/copyShiftsByCompany.php", {
        CopyStartDate: CopyStartDate,
        CopyEndDate: CopyEndDate,
        CopyTargetDateRange: CopyTargetDateRange,
        CompanyID: CompanyID,
        LocationID: LocationID,
        UserID: UserID,
        Users: Users,
        Locations: Locations
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            if(data == "ERROR"){
                $("#CopyShiftsModalError").text("Napaka pri kopiranju izmen. Za izbrani teden ni vnešenih nobenih izmen. Izberite teden z dodanimi izmenami.");
                $("#CopyShiftsModalError").slideDown();
                setTimeout(function(){
                    $("#CopyShiftsModalError").slideUp();
                }, 3500);
            }else{
                // location.reload();
                let url = window.location.protocol + "//" + window.location.host + window.location.pathname;
                window.location.href = url;
            }
        }
    });
}

function openEndShiftModal(UUID, CurrentDate, CurrentTime) {

    $.post(BASE_URL + "/application/ajax/admin/openEndShiftModal.php", {
        UUID: UUID,
    }, function (data, status) {
        if (status == "success") {
            console.log(data);
            let n = JSON.parse(data);
            console.log(n.dateTime);
            console.log(n.now);
            let now = new Date();
            let NdateTime = n.dateTime;
            let dateTime = new Date(NdateTime);

            $('#DatePicker').daterangepicker({
                    "singleDatePicker": true,
                    "timePicker": true,
                    "timePicker24Hour": true,
                    "locale": {
                        "cancelLabel": 'Prekliči',
                        "applyLabel": "Potrdi",
                        "format": "DD.MM.YYYY HH:mm",
                        "daysOfWeek": [
                            "Ned",
                            "Pon",
                            "Tor",
                            "Sre",
                            "Čet",
                            "Pet",
                            "Sob"
                        ],
                        "monthNames": [
                            "Januar",
                            "Februar",
                            "Marec",
                            "April",
                            "Maj",
                            "Junij",
                            "Julij",
                            "Avgust",
                            "September",
                            "Oktober",
                            "November",
                            "December"
                        ],
                        "firstDay": 1
                    },
                    "linkedCalendars": false,
                    "startDate": now,
                    "minDate": dateTime,
                }
            );

        }
    });

    $("#ShiftUUID").val(UUID);
    $("#EndShiftModal").toggleClass('is-visible');
}

function endShift() {
    let UUID = $("#ShiftUUID").val();
    let EndTime = $("#DatePicker").val();

    $.post(BASE_URL + "/application/ajax/admin/endShift.php", {
        UUID: UUID,
        EndTime: EndTime
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            location.reload();
        }
    });
}

function changeUserWorkingStatus(){

    var EmployeeID = $("#EmployeeID").val();
    var Status = $("#WorkingStatus").val();
    var UserLocationID = $("#UserLocation").val();
    var WorkingDayPart = $("#WorkingDayPart").val();
    //var Date = $("#Date").val(); // DEPRECATED
    var Start = $("#Start").val();
    var End = $("#End").val();

    $.post("/application/ajax/admin/changeEmployeeStatus.php", {
        EmployeeID: EmployeeID,
        Status: Status,
        UserLocationID: UserLocationID,
        WorkingDayPart: WorkingDayPart,
        //Date: Date,
        Start: Start,
        End: End
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}

$("#calendar .fc-today-button").click(function(){

    $("#calendarHoliday .fc-today-button").click();
    $("#calendarSick .fc-today-button").click();
    $("#calendarExtraHoliday .fc-today-button").click();
    $("#calendarHours .fc-today-button").click();

});

$("#calendar .fc-prev-button").click(function(){

    //console.log("prev pressed");

    $("#calendarHoliday .fc-prev-button").click();
    $("#calendarSick .fc-prev-button").click();
    $("#calendarExtraHoliday .fc-prev-button").click();
    $("#calendarHours .fc-prev-button").click();

});

$("#calendar .fc-next-button").click(function(){

    //console.log("next pressed");

    $("#calendarHoliday .fc-next-button").click();
    $("#calendarSick .fc-next-button").click();
    $("#calendarExtraHoliday .fc-next-button").click();
    $("#calendarHours .fc-next-button").click();

});

function convertMinutesToHHMM(minutes) {
    var hours = Math.floor(minutes / 60);
    var remainingMinutes = minutes % 60;

    // Ensure minutes are always two digits
    var formattedMinutes = ('0' + remainingMinutes).slice(-2);

    // Format as hours:minutes
    if(hours < 10){
        hours = '0' + hours;
    }else{
        hours = hours;
    }

    var formattedTime = hours + ':' + formattedMinutes;

    return formattedTime;
}

function exportEmployeeExcel(){
    let UUID = $("#ExportUUID").val();
    let Month = $("#ExportMonth").val();
    let Year = $("#ExportYear").val();
    //
    // console.log(UUID);
    // console.log(Month);
    // console.log(Year);
}

function openTab(evt, tabName) {
    var i, tabcontent, tablinks;
    tabcontent = document.getElementsByClassName("tab-content");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }
    tablinks = document.getElementsByClassName("tab");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }
    var tabID = document.getElementById(tabName);
    document.getElementById(tabName).style.display = "block";
    evt.currentTarget.className += " active";
}

function printSchedule(LocationID, Type = "schedules"){
    if(Type == "schedules"){
        // Get the current date from the FullCalendar instance
        var calendar = $('#calendar').fullCalendar('getCalendar');
        var currentDate = calendar.getDate();
        currentDate = currentDate.format("YYYY-MM-DD");
    }else{
        var currentDate = $("#ExportDate").val();
    }

    $.post(BASE_URL + "/application/ajax/admin/printLocationSchedule.php", {
        LocationID: LocationID,
        CurrentDate: currentDate,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            // Parse the response JSON data to extract the URL
            // console.log(data);
            var responseData = JSON.parse(data);
            if (responseData.URL) {
                // Create an anchor element
                var link = document.createElement('a');
                // Set the href attribute to the URL
                link.href = responseData.URL;
                // Set the download attribute to force download
                link.download = responseData.Filename;
                // Trigger a click event to initiate download
                link.click();
                // Remove the link from the DOM after download is triggered
                setTimeout(function() {
                    link.remove();
                }, 1000);
            }
        }
    });
}

function printScheduleNoNames(LocationID, Type = "schedules"){
    if(Type == "schedules"){
        // Get the current date from the FullCalendar instance
        var calendar = $('#calendar').fullCalendar('getCalendar');
        var currentDate = calendar.getDate();
        currentDate = currentDate.format("YYYY-MM-DD");
    }else{
        var currentDate = $("#ExportDate").val();
    }

    $.post(BASE_URL + "/application/ajax/admin/printLocationScheduleNoNames.php", {
        LocationID: LocationID,
        CurrentDate: currentDate,
        Type: Type
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            // Parse the response JSON data to extract the URL
            var responseData = JSON.parse(data);
            if (responseData.URL) {
                // Create an anchor element
                var link = document.createElement('a');
                // Set the href attribute to the URL
                link.href = responseData.URL;
                // Set the download attribute to force download
                link.download = responseData.Filename;
                // Trigger a click event to initiate download
                link.click();
                // Remove the link from the DOM after download is triggered
                setTimeout(function() {
                    link.remove();
                }, 1000);
            }
        }
    });
}

function changeshowAll() {
    let showAll = 0;
    //check if checkbox is checked
    if ($('#showAllCheckbox').is(":checked")) {
        //do something if checked
        showall = 1;
    }else {
        showall = 0;
    }
    //get current url and add ?showAll=+showall
    let url = new URL(window.location.href);
    url.searchParams.set('showall', showall);

    //redirect to new url
    RedirectUrl = url.toString();
    //delete the last # if exists
    RedirectUrl = RedirectUrl.replace("#", "");
    window.location.href = RedirectUrl;

}

function scrollToRow(resourceId) {
    var row = $('tr[data-resource-id="' + resourceId + '"]');
    if(row.length > 0) {
        $('html, body').animate({
            scrollTop: row.offset().top - 65
        }, 1000); // 1000ms for animation speed
    }
}

function archiveMonth(){
    let Selected = $("#Month").val();
    // console.log(Selected);

    $.post(BASE_URL + "/application/ajax/admin/archiveMonth.php", {
        Selected: Selected,
    }, function (data, status) {
        if (status == "success") {
            if(data == "error"){
                $("#ArchiveMonthModalError").slideDown();
                setTimeout(function(){
                    $("#ArchiveMonthModalError").slideUp();
                }, 3000);
            }else{
                location.reload();
                // console.log(data);
            }
        }
    });
}

function lockMonth(){
    let Selected = $("#LockMonth").val();

    if(Selected != undefined){
        $.post(BASE_URL + "/application/ajax/admin/lockMonth.php", {
            Selected: Selected,
        }, function (data, status) {
            if (status == "success") {
                if(data == "error"){
                    $("#LockMonthModalError").text("Izbrani mesec je že zaključen!");
                    $("#LockMonthModalError").slideDown();
                    setTimeout(function(){
                        $("#LockMonthModalError").slideUp();
                    }, 3000);
                    // console.log(data);
                }else{
                    // initiate dowload of xls file
                    // Create an anchor element
                    var n = JSON.parse(data);
                    var link = document.createElement('a');
                    // // Set the href attribute to the URL
                    link.href = n.URL;
                    // // Set the download attribute to force download
                    link.download = n.Name;
                    // // Trigger a click event to initiate download
                    link.click();
                    // // Remove the link from the DOM after download is triggered
                    setTimeout(function () {
                        link.remove();
                        location.reload();
                    }, 2000);

                    // location.reload();
                }
            }
        });
    }else{
        $("#LockMonthModalError").text("Ni izbranega meseca!");
        $("#LockMonthModalError").slideDown();
        setTimeout(function(){
            $("#LockMonthModalError").slideUp();
        }, 3000);
    }

}

function openSendEmailModal(ArchiveID){

    $.post(BASE_URL + "/application/ajax/admin/openSendEmailModal.php", {
        ArchiveID: ArchiveID
    }, function (data, status) {
        if (status == "success") {
            $("#SelectSection").html(data);
            // initializeModal();
            $("#SendEmails").toggleClass('is-visible');
            $("body").toggleClass('body-overflow');
        }
    });
}

function sendEmails() {
    let ArchiveID = $("#ArchiveID").val();

    //remove onclick actions and show loader
    $(".cancelModal").removeAttr("onclick");
    $(".btn-close").removeAttr("onclick");
    $(".modal-toggle").removeAttr("onclick");
    $(".loading").show();
    $(".modal#SendEmails .modal-wrapper").css("opacity", ".85");


    //get the selected checkboxes of class user-checkbox
    var SelectedUsers = [];
    $('.user-checkbox.selectable:checked').each(function() {
        // console.log($(this).val());
        SelectedUsers.push($(this).val());
    });
    $.post(BASE_URL + "/application/ajax/admin/sendEmails.php", {
        ArchiveID: ArchiveID,
        SelectedUsers: SelectedUsers
    }, function (data, status) {
        // console.log(data);
        location.reload();
    });


}

function openSendEmailPreview(ArchiveID){

    $.post(BASE_URL + "/application/ajax/admin/openSendEmailPreview.php", {
        ArchiveID: ArchiveID
    }, function (data, status) {
        if (status == "success") {
            $("#Preview").html(data);
            // initializeModal();
            $("#EmailsPreview").toggleClass('is-visible');
            $("body").toggleClass('body-overflow');
        }
    });
}

function downloadSingleExcel (UserUUID, Year, Month) {

    $.post(BASE_URL + "/application/ajax/admin/downloadSingleExcel.php", {
        UserUUID: UserUUID,
        Year: Year,
        Month: Month
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            let n = JSON.parse(data);
            let link = document.createElement('a');
            link.href = n.URL;
            link.download = n.Name;
            link.click();
        }
    });
}

function exportSendEmails(UUID) {
    console.log("Exporting emails for UUID: " + UUID);
    $.post(BASE_URL + "/application/ajax/admin/downloadSendEmail.php", {
        UUID: UUID,
    }, function (data, status) {
        if (status == "success") {
            // console.log(data);
            let n = JSON.parse(data);
            let link = document.createElement('a');
            link.href = n.URL;
            link.download = n.Name;
            link.click();
        }
    });
}

function sendNotifications(UUID) {
    // Prevent the default form submission
    event.preventDefault();

    // Submit the form via AJAX
    $.ajax({
        type: 'POST',
        url: document.querySelector('form').action,
        data: $(document.querySelector('form')).serialize(),
        success: function() {
            // Call the AJAX function to send the notifications
            $.post(BASE_URL + "/application/ajax/admin/sendNotifications.php", {
                UUID: UUID
            }, function (data, status) {
                if (status == "success") {
                    location.reload();
                }
            });
        }
    });

}

function deleteMonth() {
    let calendar = $('#calendar').fullCalendar('getCalendar');
    let CurrentDate = calendar.getDate();
    CurrentDate = CurrentDate.format("YYYY-MM-DD");

    let LocationID = $("#DeleteLocationID").val();

    $.post(BASE_URL + "/application/ajax/admin/deleteMonth.php", {
        LocationID: LocationID,
        CurrentDate: CurrentDate,
    }, function (data, status) {
        if (status == "success") {
            location.reload();
        }
    });
}

function toggleUserDelete() {
    $('#DeleteUserModal').toggleClass('is-visible');
}

// function toggleCustomDate(){
//     var element = $("#CustomDate");
//     if(element.hasClass("display-none")){
//         element.hide().removeClass("display-none").fadeIn();
//     } else {
//         element.fadeOut(function(){
//             element.addClass("display-none");
//         });
//     }
// }
