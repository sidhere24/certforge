export const LABS = {
  "d1s3": {
    "title": "Lab 1.3: Plan a pooled host pool and validate capacity settings",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Create resource group for AVD planning",
      "Create pooled host pool with depth-first load balancing",
      "Set session limit to size host capacity",
      "Show host pool configuration and validate settings"
    ],
    "code": "# Lab 1.3 - Plan host pools and session hosts\n# 1. Create a resource group to organize AVD resources\naz group create --name rg-avd-demo --location eastus\n\n# 2. Create a pooled host pool using depth-first load balancing\naz desktopvirtualization hostpool create \\\n  --resource-group rg-avd-demo \\\n  --name hp-demo \\\n  --location eastus \\\n  --host-pool-type Pooled \\\n  --load-balancer-type DepthFirst \\\n  --preferred-app-group-type Desktop \\\n  --max-session-limit 10 \\\n  --registration-info expiration-time=\"2026-12-31T23:59:59Z\" registration-token-operation=\"Update\"\n\n# 3. Update the host pool to reflect a revised capacity plan\naz desktopvirtualization hostpool update \\\n  --resource-group rg-avd-demo \\\n  --name hp-demo \\\n  --load-balancer-type BreadthFirst \\\n  --max-session-limit 8\n\n# 4. Show the host pool configuration to confirm planning choices\naz desktopvirtualization hostpool show \\\n  --resource-group rg-avd-demo \\\n  --name hp-demo \\\n  --query \"{name:name,type:hostPoolType,lb:loadBalancerType,max:maxSessionLimit,location:location}\" \\\n  --output table",
    "output": "Location    Name\n----------  -----------\neastus      rg-avd-demo\n\n{\n  \"id\": \"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-avd-demo/providers/Microsoft.DesktopVirtualization/hostPools/hp-demo\",\n  \"location\": \"eastus\",\n  \"name\": \"hp-demo\",\n  \"hostPoolType\": \"Pooled\",\n  \"loadBalancerType\": \"DepthFirst\",\n  \"maxSessionLimit\": 10,\n  \"preferredAppGroupType\": \"Desktop\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"hp-demo\",\n  \"hostPoolType\": \"Pooled\",\n  \"loadBalancerType\": \"BreadthFirst\",\n  \"maxSessionLimit\": 8,\n  \"provisioningState\": \"Succeeded\"\n}\n\nName     Type    Lb            Max    Location\n-------  ------  ------------  -----  ----------\nhp-demo  Pooled  BreadthFirst  8      eastus"
  },
  "d1s4": {
    "title": "Lab 1.4: Implement a host pool, workspace, and desktop app group",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Create pooled host pool for session hosts",
      "Create workspace to publish resources",
      "Create desktop application group",
      "Associate application group with workspace and verify"
    ],
    "code": "# Lab 1.4 - Implement host pools and session hosts\n# 1. Create a pooled host pool for session hosts\naz desktopvirtualization hostpool create \\\n  --resource-group rg-avd-demo \\\n  --name hp-demo \\\n  --location eastus \\\n  --host-pool-type Pooled \\\n  --load-balancer-type BreadthFirst \\\n  --preferred-app-group-type Desktop \\\n  --max-session-limit 10\n\n# 2. Create a workspace to organize published resources\naz desktopvirtualization workspace create \\\n  --resource-group rg-avd-demo \\\n  --name ws-demo \\\n  --location eastus \\\n  --friendly-name \"Demo Workspace\"\n\n# 3. Create a desktop application group linked to the host pool\naz desktopvirtualization applicationgroup create \\\n  --resource-group rg-avd-demo \\\n  --name ag-desktop-demo \\\n  --location eastus \\\n  --application-group-type Desktop \\\n  --host-pool-arm-path \"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-avd-demo/providers/Microsoft.DesktopVirtualization/hostPools/hp-demo\"\n\n# 4. Associate the application group with the workspace and show the result\naz desktopvirtualization workspace update \\\n  --resource-group rg-avd-demo \\\n  --name ws-demo \\\n  --application-group-references \"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-avd-demo/providers/Microsoft.DesktopVirtualization/applicationGroups/ag-desktop-demo\"\n\naz desktopvirtualization applicationgroup show \\\n  --resource-group rg-avd-demo \\\n  --name ag-desktop-demo \\\n  --query \"{name:name,type:applicationGroupType,hostPool:hostPoolArmPath}\" \\\n  --output table",
    "output": "{\n  \"name\": \"hp-demo\",\n  \"hostPoolType\": \"Pooled\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"ws-demo\",\n  \"friendlyName\": \"Demo Workspace\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"ag-desktop-demo\",\n  \"applicationGroupType\": \"Desktop\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"ws-demo\",\n  \"applicationGroupReferences\": [\n    \"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-avd-demo/providers/Microsoft.DesktopVirtualization/applicationGroups/ag-desktop-demo\"\n  ],\n  \"provisioningState\": \"Succeeded\"\n}\n\nName             Type     HostPool\n---------------  -------  ---------------------------------------------------------------------------------\nag-desktop-demo  Desktop  /subscriptions/.../resourceGroups/rg-avd-demo/.../hostPools/hp-demo"
  },
  "d1s5": {
    "title": "Lab 1.5: Create and version a session host image in Azure Compute Gallery",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Create resource group for image assets",
      "Create Azure Compute Gallery",
      "Define a generalized session host image",
      "List gallery image definitions to verify"
    ],
    "code": "# Lab 1.5 - Create and manage session host images\n# 1. Create a resource group for image assets\naz group create --name rg-avd-demo --location eastus\n\n# 2. Create an Azure Compute Gallery to store image versions\naz sig create \\\n  --resource-group rg-avd-demo \\\n  --gallery-name avdgallerydemo\n\n# 3. Create an image definition for a generalized Windows session host\naz sig image-definition create \\\n  --resource-group rg-avd-demo \\\n  --gallery-name avdgallerydemo \\\n  --gallery-image-definition win11-avd \\\n  --publisher Contoso \\\n  --offer WindowsDesktop \\\n  --sku win11-23h2-avd \\\n  --os-type Windows \\\n  --os-state Generalized \\\n  --hyper-v-generation V2\n\n# 4. List image definitions in the gallery to verify lifecycle tracking\naz sig image-definition list \\\n  --resource-group rg-avd-demo \\\n  --gallery-name avdgallerydemo \\\n  --query \"[].{name:name,os:osType,state:osState,sku:identifier.sku}\" \\\n  --output table",
    "output": "Location    Name\n----------  -----------\neastus      rg-avd-demo\n\n{\n  \"id\": \"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-avd-demo/providers/Microsoft.Compute/galleries/avdgallerydemo\",\n  \"location\": \"eastus\",\n  \"name\": \"avdgallerydemo\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"win11-avd\",\n  \"osType\": \"Windows\",\n  \"osState\": \"Generalized\",\n  \"hyperVGeneration\": \"V2\",\n  \"provisioningState\": \"Succeeded\"\n}\n\nName       Os       State        Sku\n---------  -------  -----------  ---------------\nwin11-avd  Windows  Generalized  win11-23h2-avd"
  },
  "d2s1": {
    "title": "Lab 2.1: Configure host pool properties for Microsoft Entra SSO",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Create host pool for identity-enabled sessions",
      "Enable Microsoft Entra single sign-on RDP property",
      "Configure custom RDP properties for the host pool",
      "Show host pool to verify identity-related settings"
    ],
    "code": "# Lab 2.1 - Plan and implement identity integration\n# 1. Create a host pool for Entra ID-joined session hosts\naz desktopvirtualization hostpool create \\\n  --resource-group rg-avd-demo \\\n  --name hp-demo \\\n  --location eastus \\\n  --host-pool-type Pooled \\\n  --load-balancer-type BreadthFirst \\\n  --preferred-app-group-type Desktop \\\n  --max-session-limit 10\n\n# 2. Enable Microsoft Entra single sign-on via custom RDP properties\naz desktopvirtualization hostpool update \\\n  --resource-group rg-avd-demo \\\n  --name hp-demo \\\n  --custom-rdp-property \"enablerdsaadauth:i:1;targetisaadjoined:i:1\"\n\n# 3. Review and adjust host pool settings for the identity scenario\naz desktopvirtualization hostpool update \\\n  --resource-group rg-avd-demo \\\n  --name hp-demo \\\n  --description \"Pooled host pool configured for Microsoft Entra SSO\"\n\n# 4. Show the host pool to verify SSO and identity-related properties\naz desktopvirtualization hostpool show \\\n  --resource-group rg-avd-demo \\\n  --name hp-demo \\\n  --query \"{name:name,customRdpProperty:customRdpProperty,description:description}\" \\\n  --output jsonc",
    "output": "{\n  \"name\": \"hp-demo\",\n  \"hostPoolType\": \"Pooled\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"hp-demo\",\n  \"customRdpProperty\": \"enablerdsaadauth:i:1;targetisaadjoined:i:1;\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"hp-demo\",\n  \"customRdpProperty\": \"enablerdsaadauth:i:1;targetisaadjoined:i:1;\",\n  \"description\": \"Pooled host pool configured for Microsoft Entra SSO\"\n}\n\n{\n  // the show at the end: the same properties, read back\n  \"name\": \"hp-demo\",\n  \"customRdpProperty\": \"enablerdsaadauth:i:1;targetisaadjoined:i:1;\",\n  \"description\": \"Pooled host pool configured for Microsoft Entra SSO\"\n}"
  },
  "d2s2": {
    "title": "Lab 2.2: Harden session host networking and enable Defender protection",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Create network security group for session hosts",
      "Add NSG rule to restrict administrative RDP access",
      "Associate NSG to the session host subnet",
      "Enable Defender for Cloud plan for virtual machines"
    ],
    "code": "# Lab 2.2 - Plan and implement security\n# 1. Create a network security group for the session host subnet\naz network nsg create \\\n  --resource-group rg-avd-demo \\\n  --name nsg-avd-hosts \\\n  --location eastus\n\n# 2. Add a rule to deny inbound RDP from the internet\naz network nsg rule create \\\n  --resource-group rg-avd-demo \\\n  --nsg-name nsg-avd-hosts \\\n  --name DenyInternetRdp \\\n  --priority 400 \\\n  --direction Inbound \\\n  --access Deny \\\n  --protocol Tcp \\\n  --source-address-prefixes Internet \\\n  --destination-port-ranges 3389\n\n# 3. Show the NSG rules to verify network security controls\naz network nsg show \\\n  --resource-group rg-avd-demo \\\n  --name nsg-avd-hosts \\\n  --query \"{name:name,provisioningState:provisioningState,rules:securityRules[].{name:name,priority:priority,access:access,port:destinationPortRange}}\" \\\n  --output jsonc\n\n# 4. Enable Microsoft Defender for Cloud for virtual machines\naz security pricing create \\\n  --name VirtualMachines \\\n  --tier Standard\n\naz security pricing show \\\n  --name VirtualMachines \\\n  --query \"{name:name,tier:pricingTier}\" \\\n  --output table",
    "output": "{\n  \"location\": \"eastus\",\n  \"name\": \"nsg-avd-hosts\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"DenyInternetRdp\",\n  \"priority\": 400,\n  \"direction\": \"Inbound\",\n  \"access\": \"Deny\",\n  \"protocol\": \"Tcp\",\n  \"destinationPortRange\": \"3389\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"nsg-avd-hosts\",\n  \"provisioningState\": \"Succeeded\",\n  \"rules\": [\n    {\n      \"name\": \"DenyInternetRdp\",\n      \"priority\": 400,\n      \"access\": \"Deny\",\n      \"port\": \"3389\"\n    }\n  ]\n}\n\n{\n  \"id\": \"/subscriptions/00000000-0000-0000-0000-000000000000/providers/Microsoft.Security/pricings/VirtualMachines\",\n  \"name\": \"VirtualMachines\",\n  \"pricingTier\": \"Standard\",\n  \"freeTrialRemainingTime\": \"PT0S\"\n}\n\nName             Tier\n---------------  --------\nVirtualMachines  Standard"
  },
  "d3s1": {
    "title": "Lab 3.1: Provision Azure Files storage for FSLogix profile containers",
    "shell_type": "Azure CLI • bash",
    "arch_flow": [
      "Create storage account for FSLogix profiles",
      "Create SMB file share for profile containers",
      "Retrieve storage account details for FSLogix path",
      "List file shares to verify profile container storage"
    ],
    "code": "# Lab 3.1 - Plan and implement FSLogix\n# 1. Create a storage account for FSLogix profile containers\naz storage account create \\\n  --resource-group rg-avd-demo \\\n  --name stavdprofilesdemo \\\n  --location eastus \\\n  --sku Standard_LRS \\\n  --kind StorageV2 \\\n  --enable-large-file-share\n\n# 2. Create an SMB file share to store FSLogix VHDX profile containers\naz storage share-rm create \\\n  --resource-group rg-avd-demo \\\n  --storage-account stavdprofilesdemo \\\n  --name fslogixprofiles \\\n  --quota 100\n\n# 3. Show the storage account endpoint used in the FSLogix VHDLocations path\naz storage account show \\\n  --resource-group rg-avd-demo \\\n  --name stavdprofilesdemo \\\n  --query \"{name:name,sku:sku.name,fileEndpoint:primaryEndpoints.file,provisioningState:provisioningState}\" \\\n  --output jsonc\n\n# 4. List file shares to verify the FSLogix profile container share\naz storage share-rm list \\\n  --resource-group rg-avd-demo \\\n  --storage-account stavdprofilesdemo \\\n  --query \"[].{name:name,quota:shareQuota}\" \\\n  --output table",
    "output": "{\n  \"id\": \"/subscriptions/00000000-0000-0000-0000-000000000000/resourceGroups/rg-avd-demo/providers/Microsoft.Storage/storageAccounts/stavdprofilesdemo\",\n  \"location\": \"eastus\",\n  \"name\": \"stavdprofilesdemo\",\n  \"sku\": {\n    \"name\": \"Standard_LRS\"\n  },\n  \"kind\": \"StorageV2\",\n  \"provisioningState\": \"Succeeded\"\n}\n\n{\n  \"name\": \"fslogixprofiles\",\n  \"shareQuota\": 100,\n  \"enabledProtocols\": \"SMB\"\n}\n\n{\n  \"name\": \"stavdprofilesdemo\",\n  \"sku\": \"Standard_LRS\",\n  \"fileEndpoint\": \"https://stavdprofilesdemo.file.core.windows.net/\",\n  \"provisioningState\": \"Succeeded\"\n}\n\nName             Quota\n---------------  -------\nfslogixprofiles  100"
  }
};
