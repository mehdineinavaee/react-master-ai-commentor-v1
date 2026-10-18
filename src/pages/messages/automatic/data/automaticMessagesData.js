export const mapAutomationToMessage = (automation) => {
    return {
        id: automation.id,
        title: automation.title ?? "",
        trigger:
            automation.trigger_value ??
            automation.trigger_type ??
            "",
        response: automation.response ?? "",
        active: Boolean(automation.is_active),
        type: automation.type,
        triggerType: automation.trigger_type,
        triggerOperator: automation.trigger_operator,
        actionType: automation.action_type,
        instagramAccount:
            automation.instagram_account ?? null,
    };
};

export const mapAutomationsToMessages = (
    automations = [],
) => {
    return automations.map(mapAutomationToMessage);
};
