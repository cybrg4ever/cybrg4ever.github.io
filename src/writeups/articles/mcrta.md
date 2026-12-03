# MCRTA — Multi-Cloud Red Teaming Assessment

## Assessment overview

This write-up documents lessons from the Certified Multi-Cloud Red Team Analyst (MCRTA) assessment by CyberWarFare Labs. The original assessment covered AWS, Microsoft Azure and Google Cloud Platform in a training environment.

Across the three modules, the recurring themes were exposed cloud assets, web application vulnerabilities, workload identities and excessive access to cloud resources. This public edition focuses on the findings and their defensive implications rather than assessment answers or operational exploitation procedures.

## Module 1 — AWS

The AWS module illustrated how public storage exposure can disclose information about an environment. Source-code review also identified server-side request forgery (SSRF) and unsafe command execution in a web application.

The assessment highlighted the importance of EC2 workload identities, IAM groups, role trust policies and the distinction between inline and managed policies.

### Defensive lessons

- Review S3 public-access settings and restrict access to sensitive objects.
- Keep repository metadata outside publicly served application directories.
- Validate outbound destinations and avoid executing commands assembled from user input.
- Require IMDSv2 where supported and apply least privilege to instance roles.
- Review IAM trust relationships and monitor unexpected role activity.

## Module 2 — Azure

The Azure module examined an exposed application, managed identities, identity token claims, Azure Resource Manager and Microsoft Graph permissions.

An important distinction was the scope of role assignments: a permission can apply to an individual resource rather than an entire subscription. Directory permissions and resource management permissions also need to be assessed separately.

### Defensive lessons

- Minimize managed identity permissions and review role assignments at each resource scope.
- Review application ownership and Microsoft Graph permissions.
- Monitor unusual managed identity activity and protect applications against SSRF.
- Remove source-control metadata from public web deployments.

## Module 3 — Google Cloud Platform

The GCP module highlighted a service account key exposed in a repository configuration, compute workload identities, project and instance-level IAM policies, custom roles and storage permissions.

The key lesson is that encoding a credential is not encryption. Removing a sensitive file from the current version of a repository also does not automatically remove it from version history.

### Defensive lessons

- Prefer short-lived workload identity credentials over long-lived service account keys.
- Revoke and rotate exposed keys and investigate their use.
- Scan repository history for secrets and review CI/CD configurations.
- Review project-level and resource-level IAM bindings and custom permissions.
- Restrict storage access and monitor unusual service account activity.

## Cross-cloud takeaways

- Cloud metadata services and workload identities are sensitive trust boundaries.
- SSRF and unsafe command execution can have consequences beyond the vulnerable application.
- Source-code review can distinguish genuine security issues from misleading application behavior.
- Least privilege, secret management and resource-level access reviews are essential across all three providers.
- Temporary credentials have limited lifetimes, but misuse during their validity period remains a risk.

## Skills demonstrated

- Cloud security assessment across AWS, Azure and GCP.
- IAM, RBAC, role trust and policy analysis.
- JWT claim interpretation and cloud identity concepts.
- Source-code security review and cloud misconfiguration analysis.
- Identifying defensive controls for cloud workloads and CI/CD.

## Publication note

Adapted from the author's MCRTA assessment write-up. This public edition omits target identifiers, assessment flags, credential-access commands and certificate identifiers. The original describes a hands-on training assessment; the defensive recommendations above are editorial additions, not claims of completed remediation.
