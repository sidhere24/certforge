import fs from 'node:fs';
import path from 'node:path';

const COURSES_DIR = path.join(process.cwd(), 'seed', 'courses');

const sailIiqAssoc = {
  slug: 'sail-iiq-assoc',
  exam: 'SAIL-IIQ-ASSOC',
  title: 'SailPoint Certified IdentityIQ Associate',
  summary: 'Foundational architecture, identity aggregation, application onboarding, and governance in SailPoint IdentityIQ.',
  description: 'A comprehensive foundational curriculum for identity professionals preparing for the SailPoint Certified IdentityIQ Associate exam. Covers IdentityIQ architecture, data models, connector integrations, and certification campaigns.',
  modules: [
    {
      title: 'IdentityIQ Architecture and Administration',
      summary: 'IdentityIQ components, application schema mapping, identity refresh, and reporting.',
      lessons: [
        {
          title: 'IdentityIQ Core Architecture and Application Onboarding',
          overview: 'Application definitions, correlation rules, account aggregation tasks, and identity mapping.',
          content: 'SailPoint IdentityIQ is an enterprise identity governance platform deployed on-premises or in cloud IaaS. Core architecture relies on an application server (e.g. Apache Tomcat), relational database repository (MySQL, Oracle, or SQL Server), and task server workers. Applications define connections to target systems (Active Directory, LDAP, JDBC, REST). Aggregation tasks pull account and group data into IdentityIQ, using Account Correlation rules to link target accounts to unique Identity cubes based on common attributes (such as employeeID or email). Identity Refresh tasks evaluate role memberships, policy violations (Separation of Duties), and synchronization across connected endpoints.',
          est_minutes: 25,
          tasks: [
            'Configure an Active Directory direct connector with filtered schema attributes',
            'Write an account correlation rule linking target sAMAccountName to employeeNumber',
            'Execute and monitor an Identity Refresh task with role detection enabled'
          ],
          questions: [
            {
              prompt: 'In SailPoint IdentityIQ, what is the primary function of an Account Aggregation task?',
              options: [
                'Scanning target connected applications and loading account/entitlement data into the IdentityIQ database',
                'Compiling Java source code files into executable bytecode archives on the application server',
                'Encrypting the relational database connection credentials stored in iiq.properties',
                'Sending automated SMS notifications to end users requiring immediate password changes'
              ],
              correct: 0,
              difficulty: 1,
              explanation: 'Account Aggregation scans configured target applications, extracts accounts, attributes, and entitlements, and populates or updates the IdentityIQ repository.',
              reasons: [
                'Correct: Aggregation connects to target systems and imports account schema data into IdentityIQ.',
                'Incorrect: Compiling Java is a development build process, not an aggregation task.',
                'Incorrect: Database encryption is handled by the identityiq encrypt command-line utility.',
                'Incorrect: SMS notifications are handled by workflow notification handlers, not aggregation.'
              ]
            }
          ]
        }
      ]
    }
  ]
};

const sailIiqEng = {
  slug: 'sail-iiq-eng',
  exam: 'SAIL-IIQ-ENG',
  title: 'SailPoint Certified IdentityIQ Engineer',
  summary: 'Advanced engineering, custom BeanShell rules, complex workflows, lifecycle event triggers, and performance tuning.',
  description: 'An advanced technical engineering curriculum for senior consultants and developers preparing for the SailPoint Certified IdentityIQ Engineer certification. Covers custom Java/BeanShell rules, workflow customizations, integration with ticketing systems, and enterprise clustering.',
  modules: [
    {
      title: 'Advanced IdentityIQ Engineering and Workflows',
      summary: 'BeanShell programming, provisioning policies, LCM workflows, and performance optimization.',
      lessons: [
        {
          title: 'Custom BeanShell Rules and Lifecycle Manager (LCM) Workflows',
          overview: 'Writing BuildMap, Correlation, and Pre-Delegation rules, customizing Business Processes, and transaction handling.',
          content: 'SailPoint IdentityIQ Engineer requires deep expertise in BeanShell (Java scripting within the SailPoint context) and XML object configuration. Custom rules (such as BuildMap, Custom, BeforeProvisioning, and Correlation rules) execute inside the SailPointContext to manipulate SailPoint objects (Identity, Link, Bundle, Application). Lifecycle Manager (LCM) coordinates business processes via XML workflows using Workflow Step transitions, Approval schemes, and Provisioning Plans. Provisioning transactions leverage the Provisioner API and IntegrationConfig to dispatch requests to native connectors or external ITSM systems (ServiceNow, Jira). Performance tuning requires indexing extended identity attributes in identityiq schema and optimizing task thread pools.',
          est_minutes: 30,
          tasks: [
            'Develop a custom BeanShell BuildMap rule to parse delimited multi-valued attributes',
            'Customize an LCM Provisioning workflow to include multi-tier manager approvals',
            'Optimize database query indexes for extended identity attributes in iiq.properties'
          ],
          questions: [
            {
              prompt: 'In SailPoint IdentityIQ custom development, what environment object provides the API gateway for querying, creating, and locking database objects inside BeanShell rules?',
              options: [
                'The SailPointContext (context) object passed implicitly into the execution scope',
                'The Java Virtual Machine ThreadPoolExecutor thread controller',
                'The Apache Tomcat Cataline ServletContext environmental interface',
                'The raw JDBC PreparedStatement driver connection directly'
              ],
              correct: 0,
              difficulty: 3,
              explanation: 'The SailPointContext (context) object is the primary programmatic interface in IdentityIQ. It provides methods like context.getObject(), context.saveObject(), and context.commitTransaction().',
              reasons: [
                'Correct: The SailPointContext object provides the complete API to search, lock, persist, and manage IdentityIQ objects.',
                'Incorrect: ThreadPoolExecutor manages concurrent task threads, not the SailPoint object relational persistence API.',
                'Incorrect: ServletContext is a generic web container object that has no awareness of IdentityIQ identity models.',
                'Incorrect: Developers work through SailPointContext rather than issuing raw JDBC calls directly.'
              ]
            }
          ]
        }
      ]
    }
  ]
};

fs.writeFileSync(path.join(COURSES_DIR, 'sail-iiq-assoc.json'), JSON.stringify(sailIiqAssoc, null, 2) + '\n');
fs.writeFileSync(path.join(COURSES_DIR, 'sail-iiq-eng.json'), JSON.stringify(sailIiqEng, null, 2) + '\n');
console.log('Created sail-iiq-assoc and sail-iiq-eng course files.');
