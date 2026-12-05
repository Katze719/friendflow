-- Existing entries have no recorded modification time.
ALTER TABLE expenses ADD COLUMN updated_at TIMESTAMPTZ;
ALTER TABLE splitwise_payments ADD COLUMN updated_at TIMESTAMPTZ;

ALTER TABLE expenses ALTER COLUMN updated_at SET DEFAULT NOW();
ALTER TABLE splitwise_payments ALTER COLUMN updated_at SET DEFAULT NOW();

CREATE FUNCTION set_splitwise_updated_at() RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at := clock_timestamp();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER expenses_updated_at
    BEFORE UPDATE ON expenses
    FOR EACH ROW EXECUTE FUNCTION set_splitwise_updated_at();

CREATE TRIGGER splitwise_payments_updated_at
    BEFORE UPDATE ON splitwise_payments
    FOR EACH ROW EXECUTE FUNCTION set_splitwise_updated_at();
