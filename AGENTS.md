<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep guest-cart persistence separate from per-user cloud snapshots; otherwise sign-in merges duplicate purchases and expose another account's cart.
- Use the shared semantic palette and stable mobile navigation cells; global link overlays must never intercept sibling actions.
- Never obscure storefront content with global fetch or startup overlays; ask permissions only in account context, keeping shopping and checkout uninterrupted.
