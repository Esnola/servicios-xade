import asyncio
from sdk.tools.github_tools import coworker_git, coworker_github_cli
d="/work/repos/servicios-xade"
async def main():
    for a in (["init","-b","main"],["add","."],["commit","-m","Web de servicios.xade.es v1"]):
        r=await coworker_git(args=a,working_dir=d); print(a[0],r.exit_code,(r.stderr or r.stdout)[:200])
    r=await coworker_github_cli(args=["repo","create","Esnola/servicios-xade","--private","--source",d,"--remote","origin","--push"],working_dir=d); print(r.exit_code,r.stdout,r.stderr[:300])
asyncio.run(main())
