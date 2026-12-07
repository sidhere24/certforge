// CertForge PL-400 read-only labs — original authored content.
// Power Platform CLI (pac) is used in its documented canonical forms only.

export const LABS = {
  "d1s1": {
    "title": "Lab 1.1: Inventory a Power Platform environment and scaffold a solution",
    "shell_type": "Power Platform CLI • bash",
    "arch_flow": [
      "Sign in to the environment",
      "List the environments you can reach",
      "Scaffold a solution with a publisher prefix",
      "Confirm the scaffold on disk"
    ],
    "code": "# Lab 1.1 - environment inventory + solution scaffold\n# Power Platform CLI (pac), documented commands\npac auth create --name contoso-dev --url https://contoso-dev.crm.dynamics.com\n\n# Step 2: see which environments your account can administer\npac env list\n\n# Step 3: scaffold the solution folder and publisher for custom components\npac solution init --publisher-name \"Contoso Ltd\" --publisher-prefix contoso --outputdir contoso_core\n\n# Step 4: confirm the solution files exist\nls -la contoso_core",
    "output": "Authentication profile 'contoso-dev' created.\n\n[\n  {\n    \"Name\": \"Contoso Dev\",\n    \"UniqueName\": \"contosodev0123456789\",\n    \"Type\": \"CommonDataService\",\n    \"Url\": \"contoso-dev.crm.dynamics.com\"\n  }\n]\n\nInitialized solution contoso_core in contoso_core\nContents: [Content_Types].xml  solution.xml  contoso_core.zip\n\ntotal 24\ndrwxr-xr-x. 3 root root 4096 Dec  7 10:20 .\ndrwxr-xr-x. 2 root root 4096 Dec  7 10:20 ..\n-rw-r--r--. 1 root root  704 Dec  7 10:20 [Content_Types].xml\n-rw-r--r--. 1 root root 1875 Dec  7 10:20 contoso_core.zip\n-rw-r--r--. 1 root root 1204 Dec  7 10:20 solution.xml"
  },
  "d2s1": {
    "title": "Lab 2.1: Build a client script for a model-driven app form",
    "shell_type": "Power Platform CLI • bash",
    "arch_flow": [
      "Sign in to the environment",
      "Scaffold the solution first",
      "Write a Client API event handler",
      "Pack the solution for deployment"
    ],
    "code": "# Lab 2.1 - client scripting for a model-driven form\n# Xrm Client API: OnLoad handler that reads a form value\npac auth create --name contoso-dev --url https://contoso-dev.crm.dynamics.com\n\n# Step 2: scaffold the solution the web resource ships in\npac solution init --publisher-name \"Contoso Ltd\" --publisher-prefix contoso --outputdir contoso_core\n\n# Step 3: write the Client API script (registered as a form OnLoad handler) and confirm it on disk\nmkdir -p contoso_core/WebResources && cat > contoso_core/WebResources/res_accountOnLoad.js <<'EOF' && ls contoso_core/WebResources/res_accountOnLoad.js\nvar contoso = contoso || {};\ncontoso.accountOnLoad = function (executionContext) {\n  var formContext = executionContext.getFormContext();\n  var accountName = formContext.getAttribute('name').getValue();\n  if (accountName) {\n    formContext.ui.setFormNotification('Loaded: ' + accountName, 'INFO', 'contosoLoaded');\n  }\n};\nEOF\n\n# Step 4: pack the solution (validation + build artifact)\npac solution pack --zipfile contoso_core.zip --folder contoso_core",
    "output": "Authentication profile 'contoso-dev' created.\n\nInitialized solution contoso_core in contoso_core\n\ncontoso_core/WebResources/res_accountOnLoad.js\n\nSolution packed successfully: contoso_core.zip"
  },
  "d3s1": {
    "title": "Lab 3.1: Create and register a Dataverse plug-in project",
    "shell_type": "Power Platform CLI • bash",
    "arch_flow": [
      "Sign in to the environment",
      "Scaffold the .NET class library",
      "Build it in Release",
      "Add the project to your solution"
    ],
    "code": "# Lab 3.1 - plug-in pipeline + project scaffold\n# The plug-in itself registers against pre-operation on create:contact\npac auth create --name contoso-dev --url https://contoso-dev.crm.dynamics.com\n\n# Step 2: scaffold the .NET class library for the plug-in\ndotnet new classlib -n Contoso.PlugIns\n\n# Step 3: build it in Release (the Plug-in Registration Tool loads this DLL)\ndotnet build Contoso.PlugIns -c Release\n\n# Step 4: add the plug-in project to your solution\npac solution add-reference --path ./Contoso.PlugIns/Contoso.PlugIns.csproj",
    "output": "Authentication profile 'contoso-dev' created.\n\nThe template 'Class Library' was created successfully.\n\nContoso.PlugIns -> /home/contoso/Contoso.PlugIns/bin/Release/net8.0/Contoso.PlugIns.dll\nBuild succeeded.\n  0 Warning(s)\n  0 Error(s)\n\nReference './Contoso.PlugIns/Contoso.PlugIns.csproj' added to solution contoso_core"
  }
};
