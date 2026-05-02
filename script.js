const workflows = {
  land: {
    label: "Land-based",
    houses: ["FBMbr", "FMQ", "NTT"],
    approve: {
      FBMbr: {
        tasks: [
          ["Asana", "Move the project to APPROVED. Upload Test Cycle, and CSV from SD."],
          ["MDM", "Update status to Approved, insert dates and tester."],
          ["Release Notes (RN)", "Process the RN from Drako Suite and upload to Asana."],
          ["Arribanesh", "Approve product."],
          ["Email Market", "Use assigned release mailing list + RN + pilot instruction."]
        ],
        note: true,
        output: ["MDM - OK", "ASANA - OK", "RN - OK", "Arribanesh - OK", "EMAIL MARKET - OK", "Project closed."]
      },
      FMQ: {
        tasks: [
          ["Asana", "Move the project to APPROVED. Upload Test Cycle, and CSV from SD."],
          ["MDM", "Update status to Approved, insert dates and tester."],
          ["Release Notes (RN)", "Process the RN from Drako Suite and upload to Asana."],
          ["FMQ", "Reply to their release email with test results attached."],
          ["Arribanesh", "Approve product."],
          ["Email Market", "Use assigned release mailing list + RN + pilot instruction."]
        ],
        note: true,
        output: ["MDM - OK", "ASANA - OK", "FMQ - OK", "RN - OK", "Arribanesh - OK", "EMAIL MARKET - OK", "Project closed."]
      },
      NTT: {
        tasks: [
          ["Asana", "Move the project to APPROVED. Upload Test Cycle, and CSV from SD."],
          ["MDM", "Update status to Approved, insert dates and tester."],
          ["Release Notes (RN)", "Process the RN from Drako Suite and upload to Asana."],
          ["NTT", "Reply to their release email with test results attached."],
          ["Arribanesh", "Approve product."],
          ["Email Market", "Use assigned release mailing list + RN + pilot instruction."]
        ],
        note: true,
        output: ["MDM - OK", "ASANA - OK", "NTT - OK", "RN - OK", "Arribanesh - OK", "EMAIL MARKET - OK", "Project closed."]
      }
    },
    reject: {
      FMQ: {
        tasks: [
          ["Asana", "Move to Rejected, upload Test Result and CSV from SD."],
          ["MDM", "Update status to Rejected, insert rejection reason, dates and tester."],
          ["Arribanesh", "Reject product."],
          ["FMQ", "Reply to their release email with test results attached."],
          ["Asana", "Duplicate the task and create a new one in Planned FMQ and assign it to Product Manager."]
        ],
        output: ["Asana - OK", "FMQ - OK", "Arribanesh - Rejected", "MDM - Rejected", "Project closed."]
      },
      FBMbr: {
        tasks: [
          ["Asana", "Move to Rejected, upload Test Result and CSV from SD."],
          ["MDM", "Update status to Rejected, insert rejection reason, dates and tester."],
          ["Arribanesh", "Reject product."],
          ["Asana", "Duplicate the task and create a new one in Planned FBMbr and assign it to Product Manager."]
        ],
        output: ["Asana - OK", "MDM - Rejected", "Arribanesh - Rejected", "Project closed."]
      }
    }
  },
  online: {
    label: "Online",
    houses: ["Vertsa", "NTT"],
    approve: {
      Vertsa: {
        tasks: [
          ["Asana", "Move the project to APPROVED. Upload Test Cycle, and CSV from back office."],
          ["MDM", "Update status to Approved, insert dates and tester."],
          ["Vertsa Preview", "Change status to release."],
          ["Vertsa Email", "Reply to their release email with test results attached."]
        ],
        output: ["MDM - OK", "Asana - OK", "Vertsa Preview - Released", "Vertsa Email - OK", "Project Closed."]
      },
      NTT: {
        tasks: [
          ["Asana", "Move the project to APPROVED. Upload Test Cycle, and CSV from back office."],
          ["MDM", "Update status to Approved, insert dates and tester."],
          ["Vertsa Preview", "Change status to release."],
          ["NTT Email", "Reply to their release email with test results attached."]
        ],
        output: ["MDM - OK", "Asana - OK", "Vertsa Preview - Released", "NTT Email - OK", "Project Closed."]
      }
    },
    reject: {
      Vertsa: {
        tasks: [
          ["Asana", "Move the project to REJECTED. Upload Test Cycle, and CSV from back office."],
          ["MDM", "Update status to Rejected, insert rejection reason, dates and tester."],
          ["Vertsa Preview", "Change status to Rejected."],
          ["Vertsa Email", "Reply to their release email with test results attached."]
        ],
        output: ["MDM - Rejected", "Asana - OK", "Vertsa Preview - Rejected", "Vertsa Email - OK", "Project Closed."]
      },
      NTT: {
        tasks: [
          ["Asana", "Move the project to REJECTED. Upload Test Cycle, and CSV from back office."],
          ["MDM", "Update status to Rejected, insert rejection reason, dates and tester."],
          ["Vertsa Preview", "Change status to Rejected."],
          ["NTT Email", "Reply to their release email with test results attached."]
        ],
        output: ["MDM - Rejected", "Asana - OK", "Vertsa Preview - Rejected", "NTT Email - OK", "Project Closed."]
      }
    }
  }
};

const productType = document.getElementById("productType");
const softwareHouse = document.getElementById("softwareHouse");
const processType = document.getElementById("processType");
const taskList = document.getElementById("taskList");
const finishBtn = document.getElementById("finishBtn");
const resultOutput = document.getElementById("resultOutput");
const progressBadge = document.getElementById("progressBadge");
const workflowLabel = document.getElementById("workflowLabel");
const workflowTitle = document.getElementById("workflowTitle");
const noteBox = document.getElementById("noteBox");
const noteContent = document.getElementById("noteContent");
const copyBtn = document.getElementById("copyBtn");

function getAvailableHouses() {
  const product = workflows[productType.value];
  const process = product[processType.value];
  return product.houses.filter(house => process[house]);
}

function populateSoftwareHouses() {
  const current = softwareHouse.value;
  const houses = getAvailableHouses();

  softwareHouse.innerHTML = houses
    .map(house => `<option value="${house}">${house}</option>`)
    .join("");

  if (houses.includes(current)) {
    softwareHouse.value = current;
  }
}

function getCurrentWorkflow() {
  return workflows[productType.value][processType.value][softwareHouse.value];
}

function renderNotes(showNote) {
  if (!showNote) {
    noteBox.hidden = true;
    return;
  }

  noteBox.hidden = false;
  noteContent.innerHTML = `
    <ul>
      <li><strong>New Product:</strong> 30 days</li>
      <li><strong>New Version:</strong> 15 days</li>
      <li><strong>Math / Single Fix:</strong> 7 days</li>
    </ul>
  `;
}

function renderTasks() {
  populateSoftwareHouses();

  const workflow = getCurrentWorkflow();
  const label = workflows[productType.value].label;
  const action = processType.value === "approve" ? "Approving" : "Rejecting";

  workflowLabel.textContent = `${action} ${label} Product`;
  workflowTitle.textContent = `${softwareHouse.value} Tasks`;
  resultOutput.textContent = "Complete all tasks, then click FINISH.";

  taskList.innerHTML = workflow.tasks
    .map((task, index) => `
      <label class="task" for="task-${index}">
        <input id="task-${index}" type="checkbox" />
        <span>
          <strong>${task[0]}</strong>
          <small>${task[1]}</small>
        </span>
      </label>
    `)
    .join("");

  renderNotes(workflow.note);
  updateProgress();
}

function updateProgress() {
  const checkboxes = [...taskList.querySelectorAll("input[type='checkbox']")];
  const completed = checkboxes.filter(box => box.checked).length;

  checkboxes.forEach(box => {
    box.closest(".task").classList.toggle("done", box.checked);
  });

  progressBadge.textContent = `${completed} / ${checkboxes.length} done`;
  finishBtn.disabled = completed !== checkboxes.length;
}

function finishWorkflow() {
  const workflow = getCurrentWorkflow();
  resultOutput.textContent = workflow.output.join("\n");
}

productType.addEventListener("change", renderTasks);
softwareHouse.addEventListener("change", renderTasks);
processType.addEventListener("change", renderTasks);
taskList.addEventListener("change", updateProgress);
finishBtn.addEventListener("click", finishWorkflow);

copyBtn.addEventListener("click", async () => {
  await navigator.clipboard.writeText(resultOutput.textContent);
  copyBtn.textContent = "Copied!";
  setTimeout(() => (copyBtn.textContent = "Copy"), 1200);
});

renderTasks();
